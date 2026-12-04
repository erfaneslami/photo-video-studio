import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { fontEn, fontFa } from "@/lib/fonts";
import {
  getDirection,
  getHtmlLang,
  isLocale,
  locales,
  type Locale,
} from "@/lib/i18n";
import "../globals.css";

export const metadata: Metadata = {
  title: "Arash Ghanbary Studio",
  description: "Wedding photo and video studio",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale: Locale = localeParam;
  const dir = getDirection(locale);
  const lang = getHtmlLang(locale);
  const fontClassName = locale === "fa" ? fontFa.className : fontEn.className;

  return (
    <html
      lang={lang}
      dir={dir}
      className={`${fontEn.variable} ${fontFa.variable} ${fontClassName} antialiased`}
      // Boot script may set splash attrs before hydrate (same pattern as theme scripts).
      suppressHydrationWarning
    >
      <head>
        {/*
          Start splash handoff before paint. Do NOT set data-splash-lock here —
          overflow:hidden before hydrate bricks iPhone scroll if JS is late/fails.
          Also clear any stale lock + hard-failsafe unlock after 4s.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var r=document.documentElement;r.removeAttribute("data-splash-lock");if(sessionStorage.getItem("ags-splash-seen")==="1")return;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;r.setAttribute("data-splash-active","");setTimeout(function(){r.removeAttribute("data-splash-lock");},4000);}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-dvh flex flex-col">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
