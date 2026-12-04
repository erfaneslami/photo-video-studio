import type { SamplesContent } from "@/content/types";

export const samples = {
  title: "نمونه‌ها",
  slides: [
    {
      id: "sample-01",
      indexLabel: "01",
      verticalWord: "مراسم",
      description:
        "شادی بلند زیر سقف‌های طلایی — بعد خنده‌ای نرم در فضای باز، وقتی رسمیت روز کمی آرام می‌شود.",
      endImage: {
        src: "/media/samples/1-end.jpg",
        alt: "عروس و داماد در آغوشی شاد در فضای باز، دسته گل سفید در دست عروس",
        width: 736,
        height: 1078,
      },
      startBottomImage: {
        src: "/media/samples/1-thumb.jpg",
        alt: "داماد عروس را زیر طاق‌های مجلل و سقف نقاشی‌شده بالا می‌برد",
        width: 735,
        height: 850,
      },
    },
    {
      id: "sample-02",
      indexLabel: "02",
      verticalWord: "پرتره",
      description:
        "پرتره‌های سیاه‌وسفید ادیتوریال — ستون‌ها، سایه، و نوری که یک ایستادن آرام را سینمایی می‌کند.",
      endImage: {
        src: "/media/samples/2-end.jpg",
        alt: "پرتره سیاه‌وسفید زوج در نور طلایی غروب با هالهٔ نرم نور",
        width: 736,
        height: 920,
      },
      startBottomImage: {
        src: "/media/samples/2-thumb.jpg",
        alt: "پرتره سیاه‌وسفید داماد میان ستون‌های کلاسیک",
        width: 736,
        height: 1104,
      },
    },
    {
      id: "sample-03",
      indexLabel: "03",
      verticalWord: "نزدیک",
      description:
        "پیشانی‌ها نزدیک در نور طلایی؛ توری و سایه، وقتی دنیا کنار می‌رود.",
      endImage: {
        src: "/media/samples/3-end.jpg",
        alt: "پرترهٔ نزدیک و صمیمی زوج، لباس توری و نور ملایم از کنار",
        width: 735,
        height: 956,
      },
      startBottomImage: {
        src: "/media/samples/3-thumb.jpg",
        alt: "عروس و داماد در نور طلایی غروب، پیشانی به پیشانی و خندان",
        width: 736,
        height: 1104,
      },
    },
  ],
} satisfies SamplesContent;
