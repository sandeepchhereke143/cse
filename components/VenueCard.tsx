import Image from "next/image";
import Link from "next/link";
import type { Space } from "@/content/venues";
import { PhotoSlot } from "@/components/PhotoSlot";

export function VenueCard({ space }: { space: Space }) {
  return (
    <article className="card-lift group flex h-full flex-col border border-line bg-paper">
      <Link href={space.href} className="relative block aspect-[4/3] overflow-hidden bg-sand">
        {space.photos[0] ? (
          <Image src={space.photos[0].src} alt={space.photos[0].alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="zoom-img object-cover" />
        ) : (
          <PhotoSlot label={`Photograph needed for ${space.name}.`} />
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs uppercase tracking-[0.16em] text-gold-deep">{space.setting}</p>
        <h3 className="mt-2 font-serif text-3xl text-forest">
          <Link href={space.href}>{space.name}</Link>
        </h3>
        <p className="mt-2 text-sm text-muted">{space.capacityLabel}</p>
        <p className="mt-3 flex-1 text-sm leading-6">{space.summary}</p>
        <Link href={space.href} className="mt-4 inline-flex min-h-11 items-center text-sm underline decoration-gold underline-offset-4">
          View {space.name}
        </Link>
      </div>
    </article>
  );
}
