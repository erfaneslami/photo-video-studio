"use client";

import type { MouseEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { swapLocalePrefix } from "@/lib/i18n";

type LanguageSwitcherProps = {
  locale: Locale;
  label: string;
};

export function LanguageSwitcher({ locale, label }: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();
  const otherLocale: Locale = locale === "en" ? "fa" : "en";
  const nextPath = swapLocalePrefix(pathname, otherLocale);

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const hash = window.location.hash;
    router.push(`${nextPath}${hash}`);
  }

  return (
    <a
      href={nextPath}
      onClick={handleClick}
      className="text-meta text-muted transition-colors hover:text-foreground"
      hrefLang={otherLocale}
      lang={otherLocale}
    >
      {label}
    </a>
  );
}
