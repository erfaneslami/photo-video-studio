import { Cormorant_Garamond, Vazirmatn } from "next/font/google";

export const fontEn = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-en",
});

export const fontFa = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-fa",
  // Keep FA out of the critical preload set; EN remains default LCP face
  preload: false,
});
