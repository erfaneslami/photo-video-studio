import { OfferParagraphs } from "@/components/motion/offer-paragraphs";
import { SamplesSlides } from "@/components/motion/samples-slides";
import { ShowroomTrack } from "@/components/motion/showroom-track";
import { SplashHandoff } from "@/components/motion/splash-handoff";
import { Contact } from "@/components/sections/contact";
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

      <ShowroomTrack direction={getDirection(locale)} locale={locale}>
        <div data-showroom-portal-root className="relative">
          <Showroom showroom={content.showroom} />
          <Contact contact={content.contact} />
        </div>
      </ShowroomTrack>

    </div>
  );
}
