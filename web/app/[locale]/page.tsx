import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { getContent } from "@/lib/content";
import { isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export default async function LocaleHomePage({
  params,
}: PageProps<"/[locale]">) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale: Locale = localeParam;
  const content = getContent(locale);
  const switchLabel =
    locale === "en" ? content.chrome.switchToFa : content.chrome.switchToEn;

  return (
    <div className="flex flex-1 flex-col bg-background text-foreground">
      <header className="flex items-center justify-between px-gutter py-6">
        <p className="text-meta text-muted tracking-wide">
          {content.chrome.brandName}
        </p>
        <LanguageSwitcher locale={locale} label={switchLabel} />
      </header>

      <main className="flex flex-1 flex-col gap-section px-gutter py-section">
        <section>
          <p className="text-meta text-muted">{content.splash.name}</p>
          <h1 className="mt-4 text-display font-medium tracking-tight text-foreground">
            {content.hero.headline}
          </h1>
          <p className="mt-4 max-w-prose text-body text-muted">
            {content.hero.supporting}
          </p>
          <p className="mt-6 text-meta text-accent">{content.hero.ctaLabel}</p>
        </section>

        <section>
          <h2 className="text-heading font-medium text-foreground">
            {content.about.title}
          </h2>
          <p className="mt-4 max-w-prose text-body text-muted">
            {content.about.body}
          </p>
        </section>

        <section id="services">
          <h2 className="text-heading font-medium text-foreground">
            {content.services.title}
          </h2>
          <p className="mt-4 max-w-prose text-body text-muted">
            {content.services.intro}
          </p>
          <ul className="mt-6 flex flex-col gap-4">
            {content.services.packages.map((pkg) => (
              <li key={pkg.id} className="text-body text-muted">
                <span className="text-foreground">{pkg.name}</span>
                {" — "}
                {pkg.priceLabel}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-heading font-medium text-foreground">
            {content.contact.title}
          </h2>
          <p className="mt-4 max-w-prose text-body text-muted">
            {content.contact.intro}
          </p>
          <ul className="mt-6 flex flex-col gap-2">
            {content.contact.social.map((item) => (
              <li key={item.id} className="text-meta text-muted">
                {item.label}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
