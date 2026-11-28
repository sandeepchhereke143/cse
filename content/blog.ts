export type Article = {
  slug: string;
  href: string;
  title: string;
  description: string;
  date: string;
  dateLabel: string;
  category: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
};

export const articles: Article[] = [
  {
    slug: "luxury-unveiled-key-considerations-when-choosing-a-luxurious-banquet-hall-in-indore",
    href: "/luxury-unveiled-key-considerations-when-choosing-a-luxurious-banquet-hall-in-indore/",
    title: "Luxury Unveiled: Key Considerations When Choosing a Luxurious Banquet Hall in Indore",
    description:
      "Ten points for choosing a banquet hall in Indore, from guest count and access to kitchens, lighting and privacy.",
    date: "2024-03-06",
    dateLabel: "6 March 2024",
    category: "Wedding events",
    image: "/photos/hero-onyx.jpg",
    imageAlt: "Round-table seating inside the Onyx banquet",
    paragraphs: [
      "Your wedding day is a celebration of love and commitment, and choosing the right venue is paramount to creating a memorable experience. When it comes to hosting a luxurious event, selecting the perfect banquet hall is essential. Here are some crucial points to consider when navigating the realm of luxurious banquet halls in Indore.",
      "Define your vision. Before you begin your search, have a clear vision of your dream wedding. Envision the ambiance, décor and overall feel you want for your special day. Knowing your preferences will guide you in selecting a banquet hall that aligns with your vision.",
      "Set budgetary parameters. Establish a realistic budget for your wedding and allocate a portion of it to the venue. Luxurious banquet halls come in various price ranges, and understanding your financial limits will help narrow down your options.",
      "Match capacity to the guest list. Determine the number of guests you plan to invite and ensure that the banquet hall can comfortably accommodate them. A spacious venue keeps guests comfortable and leaves room for the celebration.",
      "Look at location and access. Choose a location that is convenient for your guests. Consider transport and parking so people can arrive and leave without difficulty.",
      "Notice the architecture. Look for a hall whose interiors and proportions suit the day you have in mind. A room with height, light and a clear stage or dance floor is easier to dress.",
      "Ask about amenities and services. Confirm what the venue includes, from in-house catering to event coordination. Do not assume extras that are not written into the proposal.",
      "Taste the food. Food is central to the celebration. Arrange a tasting and ask how menus change for dietary preferences.",
      "Check technology. Lighting, sound and a place for presentations matter for both weddings and corporate events. Ask to see the room with the lights you are likely to use.",
      "Ask about exclusivity. Check whether the hall is yours alone for the event, or whether another function may be running nearby.",
      "Read about the venue and visit it. A walk-through shows cleanliness, acoustics and how the room feels with people in it. At Bhandari’s, The Grand Onyx, Utsav Hall, Ashoka Hall and Crystal Hall are the indoor rooms to compare.",
      "Selecting a banquet hall is easier when capacity, access and catering are checked against the same list. A venue visit is the simplest way to see whether the room matches the celebration.",
    ],
  },
  {
    slug: "top-tips-to-select-the-perfect-marriage-garden",
    href: "/top-tips-to-select-the-perfect-marriage-garden/",
    title: "Top Tips to Select the Perfect Marriage Garden for Your Special Day",
    description:
      "How to choose a marriage garden in Indore: budget, guest count, access, lawn setting, amenities and catering.",
    date: "2021-06-02",
    dateLabel: "2 June 2021",
    category: "Wedding events",
    image: "/photos/manak-3.jpg",
    imageAlt: "Guest seating on a lawn facing an evening stage",
    paragraphs: [
      "Planning a wedding involves many decisions, and one of the most important is the venue. The marriage garden sets the tone for the day and the photographs that follow. These are the checks worth making before you reserve a lawn.",
      "Define your budget before the visits. A clear range keeps the search on gardens you can actually book.",
      "Start from the guest list. The garden should hold your guests without crowding the aisles, the stage or the dining layout. Manak Ratna Lawn is published for 1,500–2,000 guests, and Amrit Bindu Lawn for 700–1,000.",
      "Location matters. Look at access from the city, parking and where guests will stay. Bhandari’s Farm & Resort is at Kanadia Square on the Indore bypass.",
      "See the lawn in person. Greenery, the position of the stage and the light at the time of your ceremony all change how the garden feels.",
      "Check the practical rooms. Ask about a place for the couple to get ready, guest washrooms, the catering layout and what happens if the weather turns.",
      "Ask who cooks. Some gardens include catering and some allow an outside caterer. At this resort, catering is part of Bhandari Caterers. Taste the menu before you decide.",
      "Read the house rules. Music timings, décor limits and when the venue must be cleared should be clear before you pay an advance.",
      "Visit more than once if you can. A second visit at the time of day you will use the lawn shows the real light and noise.",
      "Talk to couples who have used the garden, and walk the property with the booking team rather than relying on a single wide photograph.",
      "Choose a team that answers clearly. Guest counts, menus and timings should be confirmed in writing. The date you request on this website is a preference until the booking team confirms it.",
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
