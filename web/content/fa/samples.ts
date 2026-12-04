import type { SamplesContent } from "@/content/types";

export const samples = {
  title: "نمونه‌ها",
  slides: [
    {
      id: "sample-01",
      indexLabel: "01",
      verticalWord: "[PLACEHOLDER: مراسم]",
      description: "[PLACEHOLDER: توضیح کوتاه برای عکس‌های اسلاید ۰۱]",
      endImage: {
        src: "/media/samples/01-end.svg",
        alt: "[PLACEHOLDER: تصویر کامل نمونه ۰۱]",
        width: 1200,
        height: 1600,
      },
      startBottomImage: {
        src: "/media/samples/01-thumb.svg",
        alt: "[PLACEHOLDER: تصویر جزئی نمونه ۰۱]",
        width: 800,
        height: 1000,
      },
    },
    {
      id: "sample-02",
      indexLabel: "02",
      verticalWord: "[PLACEHOLDER: پرتره]",
      description: "[PLACEHOLDER: توضیح کوتاه برای عکس‌های اسلاید ۰۲]",
      endImage: {
        src: "/media/samples/02-end.svg",
        alt: "[PLACEHOLDER: تصویر کامل نمونه ۰۲]",
        width: 1200,
        height: 1600,
      },
      startBottomImage: {
        src: "/media/samples/02-thumb.svg",
        alt: "[PLACEHOLDER: تصویر جزئی نمونه ۰۲]",
        width: 800,
        height: 1000,
      },
    },
    {
      id: "sample-03",
      indexLabel: "03",
      verticalWord: "[PLACEHOLDER: جشن]",
      description: "[PLACEHOLDER: توضیح کوتاه برای عکس‌های اسلاید ۰۳]",
      endImage: {
        src: "/media/samples/03-end.svg",
        alt: "[PLACEHOLDER: تصویر کامل نمونه ۰۳]",
        width: 1200,
        height: 1600,
      },
      startBottomImage: {
        src: "/media/samples/03-thumb.svg",
        alt: "[PLACEHOLDER: تصویر جزئی نمونه ۰۳]",
        width: 800,
        height: 1000,
      },
    },
  ],
} satisfies SamplesContent;
