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
      className={`${fontEn.variable} ${fontFa.variable} ${fontClassName} h-full antialiased`}
      // Boot script may set data-splash-lock before hydrate (same pattern as theme scripts).
      suppressHydrationWarning
    >
      <head>
        {/* Locks scroll before paint on first visit so the scrollbar cannot flash under splash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(sessionStorage.getItem("ags-splash-seen")==="1")return;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;document.documentElement.setAttribute("data-splash-lock","");}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
