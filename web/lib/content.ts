import { content as en } from "@/content/en";
import { content as fa } from "@/content/fa";
import type { SiteContent } from "@/content/types";
import type { Locale } from "@/lib/i18n";

const byLocale: Record<Locale, SiteContent> = { en, fa };

export function getContent(locale: Locale): SiteContent {
  return byLocale[locale];
}
