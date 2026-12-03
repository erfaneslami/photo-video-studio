import type { SiteContent } from "@/content/types";
import { about } from "./about";
import { chrome } from "./chrome";
import { contact } from "./contact";
import { hero } from "./hero";
import { services } from "./services";
import { splash } from "./splash";

export const content = {
  chrome,
  splash,
  hero,
  about,
  services,
  contact,
} satisfies SiteContent;
