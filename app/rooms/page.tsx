import Image from "next/image";
import Link from "next/link";
import { PhotoSlot } from "@/components/PhotoSlot";
import { PageHero } from "@/components/PageHero";
import { rooms } from "@/content/rooms";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Guest Rooms",
  "Premium Executive, Executive, Family, Luxury and Deluxe suites at Bhandari’s Farm & Resort, Indore.",
  "/rooms/",
  "/photos/room-family.jpg",
);

export default function RoomsPage() {
  return (
    <>
      <PageHero eyebrow="Stay" title="Guest rooms" lede="Five suite types for the couple, family and guests. Occupancy is listed only where a photograph or the published description shows it." image="/photos/room-family.jpg" imageAlt="" />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {rooms.map((room) => (
            <article key={room.slug} className="border border-line bg-paper">
              <Link href={room.href} className="relative block aspect-[16/10] overflow-hidden bg-sand">
                {room.photos[0] ? (
                  <Image src={room.photos[0].src} alt={room.photos[0].alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                ) : (
                  <div className="absolute inset-0"><PhotoSlot label={room.photoNote || `Photograph needed for ${room.name}.`} /></div>
                )}
              </Link>
              <div className="p-5">
                <h2 className="font-serif text-3xl text-forest">{room.name}</h2>
                <p className="mt-2 text-sm leading-6">{room.summary}</p>
                <ul className="mt-3 flex flex-wrap gap-2 text-xs uppercase tracking-wide text-muted">
                  {room.amenities.map((item) => <li key={item} className="border border-line px-2 py-1">{item}</li>)}
                </ul>
                <Link href={room.href} className="mt-4 inline-flex min-h-11 items-center text-sm underline decoration-gold underline-offset-4">Room details</Link>
              </div>
            </article>
          ))}
        </div>
        <Link href="/contact/?type=accommodation" data-cta="rooms-ask" className="mt-10 btn btn-primary">
          Ask About Guest Accommodation
        </Link>
      </section>
    </>
  );
}
