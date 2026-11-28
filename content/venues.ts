export type Photo = {
  src: string;
  alt: string;
};

export type Seating = {
  label: string;
  value: string;
  needsConfirmation?: boolean;
  note?: string;
};

export type Space = {
  slug: string;
  name: string;
  kind: "lawn" | "banquet";
  setting: "Outdoor" | "Indoor";
  href: string;
  summary: string;
  capacityLabel: string;
  capacityNote?: string;
  areaLabel?: string;
  areaPending?: string;
  height?: string;
  seating: Seating[];
  amenities: string[];
  photos: Photo[];
  photoNote?: string;
  seoTitle: string;
  seoDescription: string;
};

const roundTable = (value: string): Seating => ({
  label: "Round table",
  value,
  needsConfirmation: true,
  note: "Published figure. Confirm whether this counts tables or guests before using it as a guest capacity.",
});

export const lawns: Space[] = [
  {
    slug: "manak-ratna-lawn",
    name: "Manak Ratna Lawn",
    kind: "lawn",
    setting: "Outdoor",
    href: "/lawns/manak-ratna-lawn/",
    summary:
      "A landscaped lawn arranged so the entrance opens toward the main stage, with a clear view across the guest area and a separate layout for catering, seating and a side stage.",
    capacityLabel: "1,500–2,000 guests",
    capacityNote: "Published overall guest capacity.",
    areaLabel: "350 ft × 155 ft",
    areaPending:
      "The current website states both “55,000 sq ft with 10,000 sq ft stage area” and a “65,000 sq. ft. garden”. Those area figures are held back until the business confirms the breakdown.",
    amenities: [
      "Landscaped outdoor lawn",
      "Entrance aligned to the main stage",
      "Clear view of the stage from the lawn",
      "Separate areas for catering and seating",
      "Side stage",
    ],
    photos: [
      {
        src: "/photos/manak-3.jpg",
        alt: "Evening guest seating in coloured rows on Manak Ratna Lawn, facing a lit stage",
      },
      {
        src: "/photos/manak-1.jpg",
        alt: "Lounge seating and a live music setup on Manak Ratna Lawn at night",
      },
      {
        src: "/photos/manak-2.jpg",
        alt: "Event setup on Manak Ratna Lawn, from the published lawn gallery",
      },
      {
        src: "/photos/manak-4.jpg",
        alt: "Celebration layout on Manak Ratna Lawn, from the published lawn gallery",
      },
      {
        src: "/photos/manak-5.jpg",
        alt: "Evening décor on Manak Ratna Lawn, from the published lawn gallery",
      },
    ],
    seating: [],
    seoTitle: "Manak Ratna Lawn",
    seoDescription:
      "Manak Ratna Lawn at Bhandari’s Farm & Resort, Indore. Outdoor wedding lawn with a published capacity of 1,500–2,000 guests.",
  },
  {
    slug: "amrit-bindu-lawn",
    name: "Amrit Bindu Lawn",
    kind: "lawn",
    setting: "Outdoor",
    href: "/lawns/amrit-bindu-lawn/",
    summary:
      "A smaller landscaped lawn with a grass guest area, covered sitting and greenery, suited to gatherings that do not need the largest lawn.",
    capacityLabel: "700–1,000 guests",
    capacityNote: "Published overall guest capacity.",
    areaLabel: "150 ft × 100 ft",
    areaPending:
      "The published area is 15,000 sq ft with a 1,500 sq ft stage. Confirm this breakdown with the booking team before it is used in a proposal.",
    amenities: [
      "Landscaped outdoor lawn",
      "Grass guest area",
      "Covered sitting area",
      "Greenery and lighting for photographs",
    ],
    photos: [
      {
        src: "/photos/lawn-e.jpg",
        alt: "Front lawn and the Bhandari’s Farm & Resort building in daylight",
      },
      {
        src: "/photos/gallery-5.jpg",
        alt: "Open lawn beside the resort buildings",
      },
    ],
    photoNote:
      "These lawn photographs are published on the current website, but they are not captioned as Amrit Bindu. Confirm the frames before launch.",
    seating: [],
    seoTitle: "Amrit Bindu Lawn",
    seoDescription:
      "Amrit Bindu Lawn at Bhandari’s Farm & Resort, Indore. Outdoor lawn with a published capacity of 700–1,000 guests.",
  },
];

export const banquets: Space[] = [
  {
    slug: "the-grand-onyx",
    name: "The Grand Onyx",
    kind: "banquet",
    setting: "Indoor",
    href: "/banquets/the-grand-onyx/",
    summary:
      "The largest indoor banquet at the resort. The published description presents it as a formal hall for large weddings and celebrations.",
    capacityLabel: "1,200 guests",
    capacityNote: "Published overall capacity. Layout seating is listed separately.",
    areaLabel: "19,000 sq ft",
    height: "25 ft",
    amenities: ["Indoor banquet", "Largest hall at the resort", "Formal event seating"],
    photos: [
      {
        src: "/photos/hero-onyx.jpg",
        alt: "Round tables, yellow chair sashes and a buffet inside the Onyx banquet",
      },
      {
        src: "/photos/the-grand-onyx-1-min.png",
        alt: "Published view of The Grand Onyx set with round tables",
      },
      {
        src: "/photos/the-grand-onyx-3-min.png",
        alt: "Second published view of The Grand Onyx",
      },
      {
        src: "/photos/the-grand-onyx-5-min.png",
        alt: "Third published view of The Grand Onyx",
      },
      {
        src: "/photos/the-grand-onyx-6-min.png",
        alt: "Fourth published view of The Grand Onyx",
      },
      {
        src: "/photos/the-grand-onyx-7-min.png",
        alt: "Fifth published view of The Grand Onyx",
      },
    ],
    seating: [
      { label: "Theatre", value: "1,000" },
      { label: "Cluster", value: "350" },
      roundTable("70"),
    ],
    seoTitle: "The Grand Onyx Banquet",
    seoDescription:
      "The Grand Onyx, the largest indoor banquet at Bhandari’s Farm & Resort, Indore. Published capacity 1,200 guests.",
  },
  {
    slug: "the-onyx-2",
    name: "The Onyx 2",
    kind: "banquet",
    setting: "Indoor",
    href: "/banquets/the-onyx-2/",
    summary:
      "A smaller indoor Onyx hall for celebrations that do not need the Grand Onyx.",
    capacityLabel: "300 guests",
    capacityNote: "Published overall capacity. Layout seating is listed separately.",
    areaLabel: "5,000 sq ft",
    height: "25 ft",
    amenities: ["Indoor banquet"],
    photos: [],
    photoNote:
      "A real photograph of The Onyx 2 is not labeled on the current website. Design renders are not shown in its place.",
    seating: [
      { label: "Theatre", value: "150" },
      { label: "Cluster", value: "75" },
      roundTable("10"),
    ],
    seoTitle: "The Onyx 2",
    seoDescription:
      "The Onyx 2 indoor banquet at Bhandari’s Farm & Resort, Indore. Published capacity 300 guests.",
  },
  {
    slug: "utsav-hall",
    name: "Utsav Hall",
    kind: "banquet",
    setting: "Indoor",
    href: "/banquets/utsav-hall/",
    summary:
      "The second-largest indoor banquet, fully air-conditioned, with artificial lighting for traditional and corporate occasions.",
    capacityLabel: "400 guests",
    capacityNote: "Published overall capacity. Layout seating is listed separately.",
    areaLabel: "6,500 sq ft",
    height: "14 ft",
    amenities: ["Indoor banquet", "Air-conditioned", "Artificial lighting"],
    photos: [
      {
        src: "/photos/utsav-1.jpg",
        alt: "Round tables with magenta linen set inside Utsav Hall",
      },
      {
        src: "/photos/utsav-2.jpg",
        alt: "Another view of the round-table layout inside Utsav Hall",
      },
      {
        src: "/photos/utsav-hall-3-min.jpg",
        alt: "Third published view of Utsav Hall",
      },
      {
        src: "/photos/utsav-hall-4-min.jpg",
        alt: "Fourth published view of Utsav Hall",
      },
    ],
    seating: [
      { label: "Theatre", value: "300" },
      { label: "Cluster", value: "115" },
      roundTable("25"),
    ],
    seoTitle: "Utsav Hall",
    seoDescription:
      "Utsav Hall, an air-conditioned indoor banquet at Bhandari’s Farm & Resort, Indore. Published capacity 400 guests.",
  },
  {
    slug: "ashoka-hall",
    name: "Ashoka Hall",
    kind: "banquet",
    setting: "Indoor",
    href: "/banquets/ashoka-hall/",
    summary:
      "An indoor hall used for weddings and corporate gatherings, shown on the current site with theatre-style seating and a decorated stage.",
    capacityLabel: "200 guests",
    capacityNote: "Published overall capacity. Layout seating is listed separately.",
    areaLabel: "5,500 sq ft",
    height: "14 ft",
    amenities: ["Indoor banquet", "Stage end for presentations and ceremonies"],
    photos: [
      {
        src: "/photos/ashoka-1.jpg",
        alt: "Theatre-style chairs and a marigold-trimmed stage inside Ashoka Hall",
      },
    ],
    seating: [
      { label: "Theatre", value: "180" },
      { label: "Cluster", value: "45" },
      roundTable("18"),
    ],
    seoTitle: "Ashoka Hall",
    seoDescription:
      "Ashoka Hall at Bhandari’s Farm & Resort, Indore. Indoor banquet with a published capacity of 200 guests.",
  },
  {
    slug: "crystal-hall",
    name: "Crystal Hall",
    kind: "banquet",
    setting: "Indoor",
    href: "/banquets/crystal-hall/",
    summary:
      "A smaller indoor hall described on the current site as a close, comfortable room for gatherings that do not need a large banquet.",
    capacityLabel: "100 guests",
    capacityNote: "Published overall capacity. Layout seating is listed separately.",
    areaLabel: "1,500 sq ft",
    height: "16 ft",
    amenities: ["Indoor banquet", "Suited to smaller gatherings"],
    photos: [
      {
        src: "/photos/crystal-1.jpg",
        alt: "Empty Crystal Hall with a marble floor, high windows and a ceiling light",
      },
      {
        src: "/photos/crystal-2.jpg",
        alt: "Second view of the Crystal Hall interior",
      },
    ],
    seating: [
      { label: "Theatre", value: "80" },
      { label: "Cluster", value: "25" },
      roundTable("10"),
    ],
    seoTitle: "Crystal Hall",
    seoDescription:
      "Crystal Hall at Bhandari’s Farm & Resort, Indore. Smaller indoor banquet with a published capacity of 100 guests.",
  },
  {
    slug: "mantrana-hall",
    name: "Mantrana Hall",
    kind: "banquet",
    setting: "Indoor",
    href: "/banquets/mantrana-hall/",
    summary:
      "A boardroom for meetings. The current site publishes seating layouts rather than one overall guest capacity.",
    capacityLabel: "Boardroom",
    capacityNote: "No single guest capacity is published. Use the seating layouts below.",
    areaLabel: "250 sq ft",
    height: "12 ft",
    amenities: ["Boardroom", "Meeting seating"],
    photos: [],
    photoNote:
      "A photograph of Mantrana Hall is not clearly labeled on the current website. An unlabeled stock-style boardroom image from the old page is not used here.",
    seating: [
      { label: "Oval sitting", value: "10" },
      { label: "U-shape", value: "5" },
      roundTable("4"),
    ],
    seoTitle: "Mantrana Hall",
    seoDescription:
      "Mantrana Hall, the boardroom at Bhandari’s Farm & Resort, Indore. Published seating for oval, U-shape and round-table layouts.",
  },
];

export const spaces = [...lawns, ...banquets];

export function getSpace(kind: Space["kind"], slug: string) {
  return spaces.find((space) => space.kind === kind && space.slug === slug);
}

export const featuredSpaces = [
  getSpace("banquet", "the-grand-onyx")!,
  getSpace("lawn", "manak-ratna-lawn")!,
  getSpace("lawn", "amrit-bindu-lawn")!,
];
