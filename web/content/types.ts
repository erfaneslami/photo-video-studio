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
