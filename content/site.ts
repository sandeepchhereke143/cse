export const site = {
  name: "Bhandari’s Farm & Resort",
  legalName: "Bhandari Farm and Resort",
  caterer: "Bhandari Caterers",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://bhandaris.co.in",
  email: "info@bhandaris.co.in",
  phones: [
    { label: "Primary", display: "+91 91446 77777", tel: "+919144677777" },
    { label: "Secondary", display: "+91 95754 56456", tel: "+919575456456" },
  ],
  address: {
    line1: "Bhandari Farm and Resort",
    street: "Kanadia Road, By-pass Square",
    city: "Indore",
    postalCode: "452003",
    country: "India",
  },
  hours: "Monday–Friday, 9:00 AM–6:00 PM",
  hoursNote:
    "Weekend and venue-visit hours are not published. The booking team confirms the visit time.",
  instagram: "https://www.instagram.com/bhandaris_catering/",
  facebook: "https://www.facebook.com/bfrindore",
  youtube: "https://www.youtube.com/@BhandariFarmResort",
  brochure:
    "https://bhandaris.co.in/wp-content/uploads/2021/09/Brochure-Bhandari-Caterers.pdf",
  brochureNote:
    "This is the catering brochure published in 2021. Confirm the current menu before quoting from it.",
  mapsQuery:
    "Bhandari Farm and Resort, Kanadia Road, By-pass Square, Indore 452003",
  heritageYear: 1980,
  resortYear: 2008,
  founder: "Virender Kumar Bhandari",
  founderLocalName: "Bindu Bhaiya",
} as const;

export function mapsDirectionsUrl() {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapsQuery)}`;
}

export function mapsEmbedUrl() {
  return `https://maps.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&z=16&output=embed`;
}

export const whatsappGreeting = "Hello, i want to discuss regarding :";

export function whatsappNumber() {
  const raw = (process.env.NEXT_PUBLIC_WHATSAPP_E164 || "").replace(/[^\d]/g, "");
  return /^\d{10,15}$/.test(raw) ? raw : "";
}

export function whatsappHref() {
  const number = whatsappNumber();
  if (!number) return "";
  return `https://wa.me/${number}?text=${encodeURIComponent(whatsappGreeting)}`;
}

export function analyticsId() {
  const id = process.env.NEXT_PUBLIC_GA_ID || "";
  return /^G-[A-Z0-9]+$/.test(id) ? id : "";
}

export function isIndexable() {
  return process.env.NEXT_PUBLIC_INDEXABLE === "true";
}
