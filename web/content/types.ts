export type ServicePackage = {
  id: string;
  name: string;
  summary: string;
  priceLabel: string;
};

export type SocialLink = {
  id: string;
  label: string;
  href: string;
};

export type SampleSlideImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type SampleSlide = {
  id: string;
  indexLabel: string;
  verticalWord: string;
  description: string;
  endImage: SampleSlideImage;
  startBottomImage: SampleSlideImage;
};

export type SamplesContent = {
  title: string;
  slides: SampleSlide[];
};

export type OfferParagraph = {
  id: string;
  title: string;
  body: string;
};

export type OfferContent = {
  title: string;
  paragraphs: OfferParagraph[];
};

export type ShowroomItem = {
  id: string;
  title: string;
  posterSrc: string;
  posterAlt: string;
  /** Local or remote muted loop path; null = poster only. */
  videoSrc: string | null;
  width: number;
  height: number;
};

export type ShowMorePartsLetterO = {
  mode: "letterO";
  before: string;
  portal: string;
  after: string;
};

export type ShowMorePartsWordGap = {
  mode: "wordGap";
  before: string;
  after: string;
};

export type ShowMoreParts = ShowMorePartsLetterO | ShowMorePartsWordGap;

export type ShowroomContent = {
  showMoreLabel: string;
  showMoreParts: ShowMoreParts;
  items: ShowroomItem[];
};

export type SiteContent = {
  chrome: {
    brandName: string;
    switchToEn: string;
    switchToFa: string;
  };
  splash: {
    name: string;
  };
  hero: {
    headline: string;
    supporting: string;
    ctaLabel: string;
  };
  samples: SamplesContent;
  offer: OfferContent;
  showroom: ShowroomContent;
  about: {
    title: string;
    body: string;
  };
  services: {
    title: string;
    intro: string;
    packages: ServicePackage[];
  };
  contact: {
    title: string;
    intro: string;
    social: SocialLink[];
  };
};
