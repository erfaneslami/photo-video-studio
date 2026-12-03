export const locales = ["en", "fa"] as const;

export type Locale = (typeof locales)[number];

export type Direction = "ltr" | "rtl";

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDirection(locale: Locale): Direction {
  return locale === "fa" ? "rtl" : "ltr";
}

export function getHtmlLang(locale: Locale): Locale {
  return locale;
}

/** Strip a leading `/en` or `/fa` segment; returns path starting with `/` or `""`. */
export function stripLocalePrefix(pathname: string): string {
  const match = pathname.match(/^\/(en|fa)(?=\/|$)/);
  if (!match) return pathname === "/" ? "" : pathname;
  const rest = pathname.slice(match[0].length);
  return rest;
}

/** Swap the locale prefix on a pathname (without hash). */
export function swapLocalePrefix(pathname: string, nextLocale: Locale): string {
  const rest = stripLocalePrefix(pathname);
  return `/${nextLocale}${rest}`;
}
