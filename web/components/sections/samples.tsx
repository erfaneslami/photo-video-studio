import Image from "next/image";
import type { SampleSlide, SiteContent } from "@/content/types";
import type { ReactNode } from "react";

type SamplesProps = {
  samples: SiteContent["samples"];
};

type PaneName = "index" | "vertical" | "thumb" | "end" | "description";

function PaneOverlay({ name }: { name: PaneName }) {
  return (
    <div
      data-samples-overlay={name}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 bg-background opacity-0"
    />
  );
}

function PaneShell({
  name,
  className,
  children,
}: {
  name: PaneName;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      data-samples-pane={name}
      className={["relative min-h-0 overflow-hidden", className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
      <PaneOverlay name={name} />
    </div>
  );
}

function layerClass(isFirst: boolean) {
  return [
    "absolute inset-0",
    isFirst
      ? "z-[1]"
      : "pointer-events-none z-0 opacity-0 [visibility:hidden]",
  ].join(" ");
}

function IndexLayers({ slides }: { slides: SampleSlide[] }) {
  return (
    <PaneShell name="index" className="flex">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          data-samples-slide={String(index)}
          data-samples-layer="index"
          className={[
            layerClass(index === 0),
            "flex items-center justify-center p-gutter",
          ].join(" ")}
        >
          <p className="text-display font-medium tracking-tight text-foreground">
            {slide.indexLabel}
          </p>
        </div>
      ))}
    </PaneShell>
  );
}

function VerticalLayers({ slides }: { slides: SampleSlide[] }) {
  return (
    <PaneShell
      name="vertical"
      className="row-span-2 h-full w-[4.5rem] md:w-[6.5rem]"
    >
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          data-samples-slide={String(index)}
          data-samples-layer="vertical"
          className={[
            // First layer stays in-flow so the column keeps real width.
            // Word sits on the inline-start edge of the wider pane.
            index === 0
              ? "relative z-[1] flex h-full items-center justify-start ps-2 pe-3 py-gutter md:ps-3 md:pe-4"
              : "absolute inset-0 z-0 flex items-center justify-start ps-2 pe-3 py-gutter opacity-0 md:ps-3 md:pe-4 [visibility:hidden]",
          ].join(" ")}
        >
          <p className="[writing-mode:vertical-rl] text-heading font-medium tracking-[0.35em] text-foreground uppercase">
            {slide.verticalWord}
          </p>
        </div>
      ))}
    </PaneShell>
  );
}

function ThumbLayers({ slides }: { slides: SampleSlide[] }) {
  return (
    <PaneShell name="thumb">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          data-samples-slide={String(index)}
          data-samples-layer="thumb"
          className={layerClass(index === 0)}
        >
          <Image
            src={slide.startBottomImage.src}
            alt={slide.startBottomImage.alt}
            width={slide.startBottomImage.width}
            height={slide.startBottomImage.height}
            sizes="(max-width: 768px) 70vw, 35vw"
            className="h-full w-full object-cover"
            unoptimized
          />
        </div>
      ))}
    </PaneShell>
  );
}

function EndLayers({ slides }: { slides: SampleSlide[] }) {
  return (
    <PaneShell name="end" className="order-1 min-h-0 md:order-2">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          data-samples-slide={String(index)}
          data-samples-layer="end"
          className={layerClass(index === 0)}
        >
          <Image
            src={slide.endImage.src}
            alt={slide.endImage.alt}
            width={slide.endImage.width}
            height={slide.endImage.height}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="h-full w-full object-cover"
            unoptimized
          />
        </div>
      ))}
    </PaneShell>
  );
}

/**
 * Description sits at the midline, entirely on the end-half side so it
 * stays beside the vertical word without covering it.
 */
function DescriptionLayers({ slides }: { slides: SampleSlide[] }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex items-center">
      <div className="pointer-events-auto ms-[50%] w-[min(18rem,45vw)] pe-gutter md:w-80">
        <PaneShell name="description" className="w-full">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              data-samples-slide={String(index)}
              data-samples-layer="description"
              className={[
                index === 0
                  ? "relative z-[1] bg-surface px-5 py-4 text-body text-foreground shadow-sm"
                  : "absolute inset-0 z-0 bg-surface px-5 py-4 text-body text-foreground opacity-0 shadow-sm [visibility:hidden]",
              ].join(" ")}
            >
              <p>{slide.description}</p>
            </div>
          ))}
        </PaneShell>
      </div>
    </div>
  );
}

export function Samples({ samples }: SamplesProps) {
  const { slides } = samples;

  return (
    <section
      id="samples"
      data-samples-root
      aria-labelledby="samples-title"
      className="relative h-dvh bg-background text-foreground"
    >
      <h2 id="samples-title" className="sr-only">
        {samples.title}
      </h2>

      {/* overflow on inner stage — pin the outer section (GSAP pin + overflow-hidden conflict) */}
      <div
        data-samples-stage
        className="relative grid h-dvh w-full grid-cols-1 grid-rows-[minmax(0,1fr)_minmax(0,1fr)] overflow-hidden md:grid-cols-2 md:grid-rows-1"
      >
        {/* Start half: index + thumb + merged vertical column */}
        <div className="relative order-2 grid min-h-0 grid-cols-[minmax(0,1fr)_auto] grid-rows-2 md:order-1">
          <IndexLayers slides={slides} />
          <VerticalLayers slides={slides} />
          <ThumbLayers slides={slides} />
        </div>

        <EndLayers slides={slides} />
        <DescriptionLayers slides={slides} />
      </div>
    </section>
  );
}
