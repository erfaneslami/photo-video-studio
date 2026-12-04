import { OfferParagraphs } from "@/components/motion/offer-paragraphs";
import { SamplesSlides } from "@/components/motion/samples-slides";
import { ShowroomTrack } from "@/components/motion/showroom-track";
import { SplashHandoff } from "@/components/motion/splash-handoff";
import { Hero } from "@/components/sections/hero";
import { Offer } from "@/components/sections/offer";
import { Samples } from "@/components/sections/samples";
import { Showroom } from "@/components/sections/showroom";
import { Splash } from "@/components/sections/splash";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { getContent } from "@/lib/content";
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
  const content = getContent(locale);
  const switchLabel =
    locale === "en" ? content.chrome.switchToFa : content.chrome.switchToEn;

  return (
    <div className="flex flex-1 flex-col bg-background text-foreground">
      <header className="absolute start-0 end-0 top-0 z-20 flex w-full items-center justify-between px-gutter py-6">
        <p className="text-meta text-muted tracking-wide">
          {content.chrome.brandName}
        </p>
        <LanguageSwitcher locale={locale} label={switchLabel} />
      </header>

      <SplashHandoff
        splash={<Splash splash={content.splash} />}
        hero={<Hero hero={content.hero} />}
      />

      <SamplesSlides direction={getDirection(locale)}>
        <Samples samples={content.samples} />
      </SamplesSlides>

      <OfferParagraphs>
        <Offer offer={content.offer} />
      </OfferParagraphs>

      <ShowroomTrack direction={getDirection(locale)}>
        <Showroom showroom={content.showroom} />
      </ShowroomTrack>

      <main className="flex flex-col gap-section px-gutter py-section">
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

        <section id="contact">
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
