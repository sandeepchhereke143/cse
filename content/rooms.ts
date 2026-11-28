import type { Photo } from "@/content/venues";

export type Room = {
  slug: string;
  name: string;
  href: string;
  summary: string;
  amenities: string[];
  bedNote: string;
  photos: Photo[];
  photoNote?: string;
  seoTitle: string;
  seoDescription: string;
};

const sharedAmenities = ["Wi-Fi", "Television", "Air conditioning", "Room service"];

export const rooms: Room[] = [
  {
    slug: "premium-executive-suite",
    name: "Premium Executive Suite",
    href: "/rooms/premium-executive-suite/",
    summary:
      "Described on the current site as a suite for the bride and groom, with a separate sleeping area and lounge.",
    amenities: sharedAmenities,
    bedNote: "Occupancy and bed setup are not published. Ask the booking team before confirming either.",
    photos: [
      { src: "/photos/executive-suite-1.jpeg", alt: "Premium Executive Suite bedroom published on the Bhandari’s website" },
      { src: "/photos/executive-suite-2.jpeg", alt: "Another published view of the Premium Executive Suite" },
      { src: "/photos/executive-suite-3.jpeg", alt: "Seating area in the published Premium Executive Suite images" },
      { src: "/photos/executive-suite-1-gal.jpg", alt: "Premium Executive Suite from the published gallery" },
    ],
    seoTitle: "Premium Executive Suite",
    seoDescription:
      "Premium Executive Suite at Bhandari’s Farm & Resort, Indore, with Wi-Fi, television, air conditioning and room service.",
  },
  {
    slug: "executive-suite",
    name: "Executive Suite",
    href: "/rooms/executive-suite/",
    summary:
      "Described as a newer room for guests, with the modern amenities listed on the rooms page.",
    amenities: sharedAmenities,
    bedNote: "Occupancy and bed setup are not published.",
    photos: [
      { src: "/photos/executive-1.jpeg", alt: "Executive Suite bedroom published on the Bhandari’s website" },
      { src: "/photos/executive-2.jpeg", alt: "Second published view of the Executive Suite" },
      { src: "/photos/executive-3.jpeg", alt: "Third published view of the Executive Suite" },
    ],
    seoTitle: "Executive Suite",
    seoDescription:
      "Executive Suite at Bhandari’s Farm & Resort, Indore. Guest accommodation with the amenities published on the rooms page.",
  },
  {
    slug: "family-suite",
    name: "Family Suite",
    href: "/rooms/family-suite/",
    summary:
      "A larger room with wooden flooring, more than one bed, storage and space for guests to sit.",
    amenities: sharedAmenities,
    bedNote:
      "The published photographs show one double bed and one single bed. A maximum occupancy is not stated.",
    photos: [
      {
        src: "/photos/room-family.jpg",
        alt: "Family Suite with a double bed, a single bed, wooden flooring, curtains and an air conditioner",
      },
      {
        src: "/photos/family-2.jpg",
        alt: "Family Suite from the foot of the beds, showing the double bed, single bed and wall décor",
      },
    ],
    seoTitle: "Family Suite",
    seoDescription:
      "Family Suite at Bhandari’s Farm & Resort, Indore. Wooden flooring, a double bed and a single bed in the published photographs.",
  },
  {
    slug: "luxury-suite",
    name: "Luxury Suite",
    href: "/rooms/luxury-suite/",
    summary:
      "Described as a room with the listed amenities and a separate sitting area for work and rest.",
    amenities: sharedAmenities,
    bedNote: "Occupancy and bed setup are not published.",
    photos: [
      { src: "/photos/luxury-1.jpeg", alt: "Luxury Suite sitting area published on the Bhandari’s website" },
      { src: "/photos/luxury-2.jpeg", alt: "Second published view of the Luxury Suite" },
      { src: "/photos/luxury-3.jpeg", alt: "Third published view of the Luxury Suite" },
      { src: "/photos/luxury-room-2-min.jpg", alt: "Luxury Suite photograph from the rooms gallery" },
    ],
    seoTitle: "Luxury Suite",
    seoDescription:
      "Luxury Suite at Bhandari’s Farm & Resort, Indore, with a published sitting area and in-room amenities.",
  },
  {
    slug: "deluxe-suite",
    name: "Deluxe Suite",
    href: "/rooms/deluxe-suite/",
    summary:
      "Described as a comfortable room with a wardrobe and tables alongside the bed.",
    amenities: sharedAmenities,
    bedNote: "Occupancy and bed setup are not published. The description mentions a wardrobe and tables beside the bed.",
    photos: [
      { src: "/photos/deluxe-1.jpeg", alt: "Deluxe Suite published on the Bhandari’s website" },
      { src: "/photos/deluxe-2.jpeg", alt: "Second published view of the Deluxe Suite" },
      { src: "/photos/deluxe-3.jpeg", alt: "Third published view of the Deluxe Suite" },
    ],
    seoTitle: "Deluxe Suite",
    seoDescription:
      "Deluxe Suite at Bhandari’s Farm & Resort, Indore, with Wi-Fi, television, air conditioning and room service.",
  },
];

export function getRoom(slug: string) {
  return rooms.find((room) => room.slug === slug);
}
