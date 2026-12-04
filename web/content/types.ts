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
