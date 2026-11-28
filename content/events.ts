import type { Photo } from "@/content/venues";

export type Occasion = {
  slug: string;
  href: string;
  title: string;
  eventType: "Wedding" | "Corporate Event" | "Social Event" | "Birthday Party";
  lede: string;
  body: string[];
  venueSlugs: string[];
  photos: Photo[];
  seoTitle: string;
  seoDescription: string;
};

export const occasions: Occasion[] = [
  {
    slug: "weddings",
    href: "/weddings/",
    title: "Weddings",
    eventType: "Wedding",
    lede: "Lawns for the pheras and baraat, indoor banquets for the reception, and suites for the couple and family.",
    body: [
      "Bhandari’s hosts weddings across Manak Ratna Lawn, Amrit Bindu Lawn and the indoor banquets, with Bhandari Caterers looking after the meal.",
      "A venue visit is the right first step. The date you request is held as a preference until the booking team confirms it.",
    ],
    venueSlugs: ["manak-ratna-lawn", "amrit-bindu-lawn", "the-grand-onyx", "utsav-hall"],
    photos: [
      {
        src: "/photos/hero-stage.jpg",
        alt: "Evening wedding performance on the resort stage under a floral canopy and chandeliers",
      },
      {
        src: "/photos/gallery-couple.jpg",
        alt: "Couple photographed on a floral stage during a celebration at the resort",
      },
      {
        src: "/photos/gallery-walk.jpg",
        alt: "Baraat procession with the groom holding a colour flare",
      },
      {
        src: "/photos/lawn-b.jpg",
        alt: "Floral wedding entrance lit at night on the resort grounds",
      },
    ],
    seoTitle: "Wedding Venues in Indore",
    seoDescription:
      "Wedding lawns and banquets at Bhandari’s Farm & Resort, Kanadia Square, Indore. Book a venue visit with Bhandari Caterers.",
  },
  {
    slug: "corporate-events",
    href: "/corporate-events/",
    title: "Corporate Events",
    eventType: "Corporate Event",
    lede: "Meetings in Mantrana Hall, presentations in Ashoka Hall, and larger gatherings in the banquets.",
    body: [
      "The resort is on the Indore bypass at Kanadia Square, with parking described on the current about page.",
      "Share the format, date and guest count. The booking team will suggest a room that matches the layout you need.",
    ],
    venueSlugs: ["mantrana-hall", "ashoka-hall", "crystal-hall", "utsav-hall"],
    photos: [
      {
        src: "/photos/ashoka-1.jpg",
        alt: "Theatre seating and a stage set for a gathering inside Ashoka Hall",
      },
      {
        src: "/photos/crystal-1.jpg",
        alt: "Crystal Hall, a smaller indoor room for meetings and private gatherings",
      },
    ],
    seoTitle: "Corporate Events in Indore",
    seoDescription:
      "Conference and meeting spaces at Bhandari’s Farm & Resort, including Mantrana Hall, Ashoka Hall and Crystal Hall.",
  },
  {
    slug: "social-events",
    href: "/social-events/",
    title: "Social Events",
    eventType: "Social Event",
    lede: "Receptions, sangeet nights and family functions across the lawns and indoor halls.",
    body: [
      "The current homepage invites guests to bring the occasion and use the venue. Social events can sit outdoors on the lawns or indoors in Utsav, Ashoka, Crystal or the Onyx halls.",
    ],
    venueSlugs: ["amrit-bindu-lawn", "utsav-hall", "ashoka-hall", "crystal-hall"],
    photos: [
      {
        src: "/photos/social.jpg",
        alt: "Dance performance on an evening stage at a celebration",
      },
      {
        src: "/photos/lawn-a.jpg",
        alt: "Guests watching an evening stage performance on a resort lawn, with fireworks overhead",
      },
      {
        src: "/photos/lawn-d.jpg",
        alt: "Outdoor dining tables under illuminated canopies on a resort lawn",
      },
    ],
    seoTitle: "Social Events in Indore",
    seoDescription:
      "Social celebrations at Bhandari’s Farm & Resort, Indore, on landscaped lawns and in indoor banquets.",
  },
  {
    slug: "birthday-parties",
    href: "/birthday-parties/",
    title: "Birthday Parties",
    eventType: "Birthday Party",
    lede: "A lawn or a smaller hall for a birthday, with catering arranged by Bhandari Caterers.",
    body: [
      "Crystal Hall and The Onyx 2 suit smaller parties. Amrit Bindu Lawn is the published option when the celebration moves outside.",
      "Tell the team the date and the approximate guest count so they can suggest a space.",
    ],
    venueSlugs: ["crystal-hall", "the-onyx-2", "amrit-bindu-lawn"],
    photos: [
      {
        src: "/photos/birthday.jpg",
        alt: "Decorated celebration entrance with a floral arch, published on the Bhandari homepage",
      },
      {
        src: "/photos/manak-1.jpg",
        alt: "Colourful lounge seating arranged for an evening gathering on the lawn",
      },
    ],
    seoTitle: "Birthday Party Venues in Indore",
    seoDescription:
      "Birthday celebrations at Bhandari’s Farm & Resort, Indore, with indoor halls, a lawn and catering.",
  },
];

export function getOccasion(slug: string) {
  return occasions.find((item) => item.slug === slug);
}
