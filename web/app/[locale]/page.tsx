import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { getDirection, isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export default async function LocaleHomePage({
  params,
}: PageProps<"/[locale]">) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale: Locale = localeParam;
  const direction = getDirection(locale);

  return (
    <div className="flex flex-1 flex-col bg-background text-foreground">
      <header className="flex items-center justify-between px-gutter py-6">
        <p className="text-meta text-muted tracking-wide">
          Arash Ghanbary Studio
        </p>
        <LanguageSwitcher locale={locale} />
      </header>

      <main className="flex flex-1 flex-col justify-center px-gutter py-section">
        <h1 className="text-display font-medium tracking-tight text-foreground">
          Locale shell
        </h1>
        <p className="mt-block max-w-prose text-body text-muted">
          Active locale: <span className="text-foreground">{locale}</span>
          {" · "}
          Direction: <span className="text-foreground">{direction}</span>
        </p>
        <p id="services" className="mt-6 text-meta text-muted">
          Hash target stub (#services) for language-switch checks.
        </p>
      </main>
    </div>
  );
}
