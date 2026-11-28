import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import type { Occasion } from "@/content/events";
import { getSpace } from "@/content/venues";

export function OccasionView({ occasion }: { occasion: Occasion }) {
  const venues = occasion.venueSlugs.map((slug) => getSpace(slug.includes("lawn") ? "lawn" : "banquet", slug)).filter(Boolean);
  const query = `/contact/?type=event&event=${encodeURIComponent(occasion.eventType)}`;
  return (
    <>
      <PageHero eyebrow="Weddings & events" title={occasion.title} lede={occasion.lede} image={occasion.photos[0]?.src} imageAlt="" />
      <article className="mx-auto max-w-6xl px-5 py-16">
        <div className="max-w-3xl space-y-4 leading-7 text-muted">
          {occasion.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <Link href={query} data-cta={`event-${occasion.slug}`} className="mt-8 btn btn-primary">
          Book a Venue Visit
        </Link>
        <h2 className="mt-16 font-serif text-4xl text-forest">Spaces that fit</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {venues.map((space) => space ? (
            <li key={space.slug} className="border border-line bg-paper p-5">
              <p className="text-xs uppercase tracking-[0.16em] text-gold-deep">{space.setting}</p>
              <h3 className="mt-2 font-serif text-3xl"><Link href={space.href}>{space.name}</Link></h3>
              <p className="mt-2 text-sm">{space.capacityLabel}</p>
            </li>
          ) : null)}
        </ul>
        <h2 className="mt-16 font-serif text-4xl text-forest">From the grounds</h2>
        <ul className="mt-6 grid grid-cols-2 gap-3">
          {occasion.photos.map((photo) => (
            <li key={photo.src} className="relative aspect-[4/3]">
              <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 50vw, 40vw" className="object-cover" />
            </li>
          ))}
        </ul>
      </article>
    </>
  );
}
