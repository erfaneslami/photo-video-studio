import type { SamplesContent } from "@/content/types";

export const samples = {
  title: "Samples",
  slides: [
    {
      id: "sample-01",
      indexLabel: "01",
      verticalWord: "Ceremony",
      description:
        "Joy held high beneath vaulted gold — then the soft outdoor laugh once the formal air softens.",
      endImage: {
        src: "/media/samples/1-end.jpg",
        alt: "Bride and groom in a joyful outdoor embrace, white bouquet in her hands",
        width: 736,
        height: 1078,
      },
      startBottomImage: {
        src: "/media/samples/1-thumb.jpg",
        alt: "Groom lifting the bride beneath ornate arches and a painted ceiling",
        width: 735,
        height: 850,
      },
    },
    {
      id: "sample-02",
      indexLabel: "02",
      verticalWord: "Portrait",
      description:
        "Editorial black and white — columns, silhouette, and light that turns a quiet pose cinematic.",
      endImage: {
        src: "/media/samples/2-end.jpg",
        alt: "Black-and-white golden-hour portrait of the couple with soft lens flare",
        width: 736,
        height: 920,
      },
      startBottomImage: {
        src: "/media/samples/2-thumb.jpg",
        alt: "Black-and-white portrait of the groom between neoclassical columns",
        width: 736,
        height: 1104,
      },
    },
    {
      id: "sample-03",
      indexLabel: "03",
      verticalWord: "Intimate",
      description:
        "Foreheads nearly touching at golden hour; lace and shadow when the world falls away.",
      endImage: {
        src: "/media/samples/3-end.jpg",
        alt: "Close intimate portrait of the couple, lace gown and soft side light",
        width: 735,
        height: 956,
      },
      startBottomImage: {
        src: "/media/samples/3-thumb.jpg",
        alt: "Bride and groom smiling forehead to forehead in golden-hour light",
        width: 736,
        height: 1104,
      },
    },
  ],
} satisfies SamplesContent;
