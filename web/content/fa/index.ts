import type { SiteContent } from "@/content/types";
import { about } from "./about";
import { chrome } from "./chrome";
import { contact } from "./contact";
import { hero } from "./hero";
import { offer } from "./offer";
import { samples } from "./samples";
import { services } from "./services";
import { showroom } from "./showroom";
import { splash } from "./splash";

export const content = {
  chrome,
  splash,
  hero,
  samples,
  offer,
  showroom,
  about,
  services,
  contact,
} satisfies SiteContent;
