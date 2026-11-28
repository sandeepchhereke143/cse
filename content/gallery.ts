export type GalleryCategory = "weddings" | "venues" | "catering" | "rooms";

export type GalleryImage = {
  src: string;
  alt: string;
  category: GalleryCategory;
  album: string;
};

export type Album = {
  slug: string;
  title: string;
  description: string;
  venueHref?: string;
  venueLabel?: string;
  images: GalleryImage[];
  emptyNote?: string;
};

const img = (
  src: string,
  alt: string,
  category: GalleryCategory,
  album: string,
): GalleryImage => ({ src, alt, category, album });

export const albums: Album[] = [
  {
    slug: "baarat",
    title: "Baraat",
    description: "A procession photograph published in the wedding gallery.",
    venueHref: "/weddings/",
    venueLabel: "Weddings",
    images: [
      img(
        "/photos/gallery-walk.jpg",
        "Baraat procession with the groom holding a colour flare",
        "weddings",
        "baarat",
      ),
    ],
  },
  {
    slug: "couple-photoshoot",
    title: "Couple photoshoot",
    description: "Couple portraits from celebrations at the resort.",
    venueHref: "/weddings/",
    venueLabel: "Weddings",
    images: [
      img(
        "/photos/gallery-couple.jpg",
        "Couple standing on a floral stage under chandeliers",
        "weddings",
        "couple-photoshoot",
      ),
      img(
        "/photos/gallery-entrance.jpg",
        "Couple under an umbrella during an evening photoshoot",
        "weddings",
        "couple-photoshoot",
      ),
    ],
  },
  {
    slug: "luxury-wedding-decor",
    title: "Luxury wedding décor",
    description: "Evening stage and floral décor from published celebration photographs.",
    venueHref: "/lawns/",
    venueLabel: "Lawns",
    images: [
      img(
        "/photos/hero-stage.jpg",
        "Wedding performance under a floral canopy and crystal chandeliers",
        "weddings",
        "luxury-wedding-decor",
      ),
      img(
        "/photos/lawn-b.jpg",
        "Floral entrance tunnel lit at night",
        "weddings",
        "luxury-wedding-decor",
      ),
      img(
        "/photos/gallery-shoot.jpg",
        "Evening stage celebration with fireworks above the floral canopy",
        "weddings",
        "luxury-wedding-decor",
      ),
    ],
  },
  {
    slug: "photoshoot-on-venue",
    title: "Photoshoot on the venue",
    description: "An evening portrait from the published gallery.",
    venueHref: "/weddings/",
    venueLabel: "Weddings",
    images: [
      img(
        "/photos/gallery-entrance.jpg",
        "Couple under an umbrella during an evening photoshoot on the venue",
        "weddings",
        "photoshoot-on-venue",
      ),
    ],
  },
  {
    slug: "lawn",
    title: "Lawn",
    description: "Daytime lawns and the resort building from the published gallery.",
    venueHref: "/lawns/",
    venueLabel: "Lawns",
    images: [
      img(
        "/photos/lawn-e.jpg",
        "Front lawn with the Bhandari’s Farm & Resort building behind it",
        "venues",
        "lawn",
      ),
      img(
        "/photos/gallery-5.jpg",
        "Open green lawn beside the resort buildings",
        "venues",
        "lawn",
      ),
      img(
        "/photos/about-home.jpg",
        "Bhandari’s Farm & Resort building seen from the garden",
        "venues",
        "lawn",
      ),
    ],
  },
  {
    slug: "lawn-2",
    title: "Lawn evening setup",
    description: "Evening seating and stage setups on the resort lawns.",
    venueHref: "/lawns/manak-ratna-lawn/",
    venueLabel: "Manak Ratna Lawn",
    images: [
      img(
        "/photos/manak-3.jpg",
        "Coloured chair rows on Manak Ratna Lawn facing the stage",
        "venues",
        "lawn-2",
      ),
      img(
        "/photos/lawn-d.jpg",
        "Dining tables under lit canopies on a resort lawn at night",
        "venues",
        "lawn-2",
      ),
      img(
        "/photos/lawn-a.jpg",
        "Guests seated for an evening performance on the lawn",
        "weddings",
        "lawn-2",
      ),
    ],
  },
  {
    slug: "bhandaris-entrance",
    title: "Bhandari’s entrance",
    description: "The resort building and the walk to the entrance.",
    venueHref: "/services/",
    venueLabel: "Venues",
    images: [
      img(
        "/photos/hero-farm.jpg",
        "Evening view of the resort building, lawn seating and event lighting",
        "venues",
        "bhandaris-entrance",
      ),
      img(
        "/photos/gallery-1.jpg",
        "Carpeted walkway to the entrance, lined with plants",
        "venues",
        "bhandaris-entrance",
      ),
    ],
  },
  {
    slug: "walk-in",
    title: "Walk-in",
    description: "The planted walkway into the venue.",
    venueHref: "/services/",
    venueLabel: "Venues",
    images: [
      img(
        "/photos/gallery-1.jpg",
        "Patterned carpet leading to the glass entrance, with potted plants on both sides",
        "venues",
        "walk-in",
      ),
    ],
  },
  {
    slug: "birthday-parties",
    title: "Birthday parties",
    description: "A decorated entrance published with the birthday section on the current homepage.",
    venueHref: "/birthday-parties/",
    venueLabel: "Birthday parties",
    images: [
      img(
        "/photos/birthday.jpg",
        "Yellow celebration arch with flowers and hanging decorations",
        "weddings",
        "birthday-parties",
      ),
      img("/photos/home-wedding.jpg", "Wedding celebration photograph from the homepage", "weddings", "birthday-parties"),
      img("/photos/couple-1.jpg", "Couple photograph published on the website", "weddings", "birthday-parties"),
      img("/photos/serciec-2.jpg", "Bride in a lehenga at a decorated stage", "weddings", "birthday-parties"),
      img("/photos/middle-Service-1-1.jpg", "Couple walking together in wedding clothes", "weddings", "birthday-parties"),
      img("/photos/B57A9245-min.jpg", "Floral entrance canopy lit for an evening celebration", "weddings", "birthday-parties"),
      img("/photos/B57A9247-min.jpg", "Evening celebration décor at the resort", "weddings", "birthday-parties"),
      img("/photos/B57A9268-min.jpg", "Another evening setup from the published gallery", "weddings", "birthday-parties"),
      img("/photos/B57A9307-min.jpg", "Lit celebration space from the published gallery", "weddings", "birthday-parties"),
      img("/photos/266A7990-min.jpg", "Event photograph published on the website", "weddings", "birthday-parties"),
    ],
  },
  {
    slug: "premium-executive-suite",
    title: "Premium Executive Suite",
    description: "The Premium Executive Suite images published on the current website.",
    venueHref: "/rooms/premium-executive-suite/",
    venueLabel: "Premium Executive Suite",
    images: [
      img("/photos/executive-suite-1-gal.jpg", "Premium Executive Suite from the published gallery", "rooms", "premium-executive-suite"),
      img("/photos/executive-suite-1.jpeg", "Premium Executive Suite bedroom", "rooms", "premium-executive-suite"),
    ],
  },
  {
    slug: "room-1",
    title: "Room 1",
    description: "Guest-room photograph from the published gallery.",
    venueHref: "/rooms/",
    venueLabel: "Rooms",
    images: [
      img("/photos/room-1.jpg", "Guest room published in the Room 1 gallery", "rooms", "room-1"),
    ],
  },
  {
    slug: "room-2-2",
    title: "Room 2",
    description: "Guest-room photograph from the published gallery.",
    venueHref: "/rooms/",
    venueLabel: "Rooms",
    images: [
      img("/photos/room-2.jpg", "Guest room published in the Room 2 gallery", "rooms", "room-2-2"),
    ],
  },
  {
    slug: "room-3",
    title: "Room 3",
    description: "Guest-room photograph from the published gallery.",
    venueHref: "/rooms/",
    venueLabel: "Rooms",
    images: [
      img("/photos/room-3.jpg", "Guest room published in the Room 3 gallery", "rooms", "room-3"),
    ],
  },
  {
    slug: "kitchen",
    title: "Kitchen plates",
    description: "Dishes published with Bhandari’s catering and Virtual Kitchen.",
    venueHref: "/catering-services/",
    venueLabel: "Catering",
    images: [
      img("/photos/5.1.png", "Thali with dal, a dry sabzi, chutney and two baati", "catering", "kitchen"),
      img("/photos/5.2.png", "Curry, roti, salad and pickle plated by Virtual Kitchen", "catering", "kitchen"),
      img("/photos/5.3.png", "Pasta with olives and cheese", "catering", "kitchen"),
      img("/photos/5.4.png", "Grilled paneer with salad", "catering", "kitchen"),
    ],
  },
];

export const galleryImages: GalleryImage[] = [
  ...albums.flatMap((album) => album.images),
  img(
    "/photos/hero-onyx.jpg",
    "Round tables and a buffet set inside the Onyx banquet",
    "venues",
    "banquets",
  ),
  img(
    "/photos/utsav-1.jpg",
    "Magenta round tables inside Utsav Hall",
    "venues",
    "banquets",
  ),
  img(
    "/photos/ashoka-1.jpg",
    "Theatre seating inside Ashoka Hall",
    "venues",
    "banquets",
  ),
  img(
    "/photos/room-family.jpg",
    "Family Suite with a double bed and a single bed",
    "rooms",
    "family-suite",
  ),
  img(
    "/photos/family-2.jpg",
    "Family Suite beds, wooden floor and decorative wall panels",
    "rooms",
    "family-suite",
  ),
  img(
    "/photos/social.jpg",
    "Dance troupe performing on an evening stage",
    "weddings",
    "social",
  ),
  img("/photos/the-grand-onyx-1-min.png", "Published view of The Grand Onyx", "venues", "the-grand-onyx"),
  img("/photos/the-grand-onyx-3-min.png", "Second published view of The Grand Onyx", "venues", "the-grand-onyx"),
  img("/photos/utsav-hall-3-min.jpg", "Published view of Utsav Hall", "venues", "utsav-hall"),
  img("/photos/luxury-1.jpeg", "Luxury Suite published on the website", "rooms", "luxury-suite"),
  img("/photos/deluxe-1.jpeg", "Deluxe Suite published on the website", "rooms", "deluxe-suite"),
  img("/photos/executive-1.jpeg", "Executive Suite published on the website", "rooms", "executive-suite"),
];

export const galleryFilters: { id: "all" | GalleryCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "weddings", label: "Weddings" },
  { id: "venues", label: "Venues" },
  { id: "catering", label: "Catering" },
  { id: "rooms", label: "Rooms" },
];

export function getAlbum(slug: string) {
  return albums.find((album) => album.slug === slug);
}
