import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { VenueCard } from "@/components/VenueCard";
import { rooms } from "@/content/rooms";
import { banquets, lawns, spaces } from "@/content/venues";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Venues",
  "Compare lawns, banquets and meeting rooms at Bhandari’s Farm & Resort by indoor or outdoor setting and published guest capacity.",
  "/services/",
);

const jump = [
  { href: "#lawns", label: "Lawns" },
  { href: "#banquets", label: "Banquets" },
  { href: "#rooms", label: "Rooms" },
];

export default function VenuesPage() {
  return (
    <>
      <PageHero
        eyebrow="Venues"
        title="Lawns, banquets and rooms"
        lede="Compare landscaped lawns, indoor banquets and guest suites at Bhandari’s Farm & Resort, Kanadia Square."
        image="/photos/hero-farm.jpg"
        imageAlt=""
      />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <nav className="flex flex-wrap gap-3" aria-label="Venue types">
          {jump.map((item) => (
            <a key={item.href} className="btn btn-ghost text-forest hover:bg-forest hover:text-paper" href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <h2 className="mt-12 font-serif text-4xl text-forest">Compare spaces</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <caption className="sr-only">Venue comparison by setting and published capacity</caption>
            <thead className="border-b border-forest text-forest">
              <tr>
                <th className="py-3 pr-4 text-xs font-medium uppercase tracking-[0.12em]">Space</th>
                <th className="py-3 pr-4 text-xs font-medium uppercase tracking-[0.12em]">Type</th>
                <th className="py-3 pr-4 text-xs font-medium uppercase tracking-[0.12em]">Published capacity</th>
                <th className="py-3 text-xs font-medium uppercase tracking-[0.12em]">Area or dimension</th>
              </tr>
            </thead>
            <tbody>
              {spaces.map((space) => (
                <tr key={space.slug} className="border-b border-line">
                  <td className="py-3 pr-4">
                    <Link className="underline decoration-gold underline-offset-4" href={space.href}>
                      {space.name}
                    </Link>
                  </td>
                  <td className="py-3 pr-4">{space.setting}</td>
                  <td className="py-3 pr-4">{space.capacityLabel}</td>
                  <td className="py-3">{space.areaLabel || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="lawns" className="mt-16 scroll-mt-28 font-serif text-4xl text-forest">Lawns</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {lawns.map((space) => <VenueCard key={space.slug} space={space} />)}
        </div>

        <h2 id="banquets" className="mt-16 scroll-mt-28 font-serif text-4xl text-forest">Banquets and meetings</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {banquets.map((space) => <VenueCard key={space.slug} space={space} />)}
        </div>

        <h2 id="rooms" className="mt-16 scroll-mt-28 font-serif text-4xl text-forest">Guest rooms</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rooms.map((room) => (
            <article key={room.slug} className="border border-line bg-paper">
              <Link href={room.href} className="relative block aspect-[16/10] overflow-hidden bg-sand">
                <Image src={room.photos[0].src} alt={room.photos[0].alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </Link>
              <div className="p-5">
                <h3 className="font-serif text-3xl text-forest">
                  <Link href={room.href}>{room.name}</Link>
                </h3>
                <p className="mt-2 text-sm leading-6">{room.summary}</p>
                <Link href={room.href} className="mt-4 inline-flex min-h-11 items-center text-sm underline decoration-gold underline-offset-4">
                  Room details
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
