import type { SamplesContent } from "@/content/types";

export const samples = {
  title: "Samples",
  slides: [
    {
      id: "sample-01",
      indexLabel: "01",
      verticalWord: "[PLACEHOLDER: Ceremony]",
      description:
        "[PLACEHOLDER: Short description for sample slide 01 photos]",
      endImage: {
        src: "/media/samples/01-end.svg",
        alt: "[PLACEHOLDER: Sample 01 full image]",
        width: 1200,
        height: 1600,
      },
      startBottomImage: {
        src: "/media/samples/01-thumb.svg",
        alt: "[PLACEHOLDER: Sample 01 detail image]",
        width: 800,
        height: 1000,
      },
    },
    {
      id: "sample-02",
      indexLabel: "02",
      verticalWord: "[PLACEHOLDER: Portrait]",
      description:
        "[PLACEHOLDER: Short description for sample slide 02 photos]",
      endImage: {
        src: "/media/samples/02-end.svg",
        alt: "[PLACEHOLDER: Sample 02 full image]",
        width: 1200,
        height: 1600,
      },
      startBottomImage: {
        src: "/media/samples/02-thumb.svg",
        alt: "[PLACEHOLDER: Sample 02 detail image]",
        width: 800,
        height: 1000,
      },
    },
    {
      id: "sample-03",
      indexLabel: "03",
      verticalWord: "[PLACEHOLDER: Reception]",
      description:
        "[PLACEHOLDER: Short description for sample slide 03 photos]",
      endImage: {
        src: "/media/samples/03-end.svg",
        alt: "[PLACEHOLDER: Sample 03 full image]",
        width: 1200,
        height: 1600,
      },
      startBottomImage: {
        src: "/media/samples/03-thumb.svg",
        alt: "[PLACEHOLDER: Sample 03 detail image]",
        width: 800,
        height: 1000,
      },
    },
  ],
} satisfies SamplesContent;
