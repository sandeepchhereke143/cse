import type { Metadata } from "next";
import { isIndexable, site } from "@/content/site";

export function pageMeta(title: string, description: string, path: string, image = "/photos/hero-farm.jpg"): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      locale: "en_IN",
      siteName: site.name,
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: isIndexable() ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EventVenue",
    name: site.legalName,
    alternateName: site.name,
    url: site.url,
    image: `${site.url}/photos/hero-farm.jpg`,
    logo: `${site.url}/photos/logo.png`,
    telephone: site.phones[0].tel,
    email: site.email,
    foundingDate: String(site.resortYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      postalCode: site.address.postalCode,
      addressCountry: "IN",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    sameAs: [site.instagram, site.facebook, site.youtube],
    parentOrganization: {
      "@type": "Organization",
      name: site.caterer,
      foundingDate: String(site.heritageYear),
      founder: {
        "@type": "Person",
        name: site.founder,
      },
    },
  };
}
