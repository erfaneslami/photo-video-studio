import type { SiteContent } from "@/content/types";

type SplashProps = {
  splash: SiteContent["splash"];
};

export function Splash({ splash }: SplashProps) {
  return (
    <section
      aria-label={splash.name}
      className="flex min-h-dvh items-center justify-center bg-background px-gutter"
    >
      <h1 className="text-display text-center font-medium tracking-tight text-foreground">
        {splash.name}
      </h1>
    </section>
  );
}
