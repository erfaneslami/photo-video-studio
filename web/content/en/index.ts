import type { SiteContent } from "@/content/types";
import { about } from "./about";
import { chrome } from "./chrome";
import { contact } from "./contact";
import { hero } from "./hero";
import { samples } from "./samples";
import { services } from "./services";
import { splash } from "./splash";

export const content = {
  chrome,
  splash,
  hero,
  samples,
  about,
  services,
  contact,
} satisfies SiteContent;
