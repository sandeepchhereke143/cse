import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { PhotoSwitcher } from "@/components/PhotoSwitcher";
import type { Space } from "@/content/venues";

export function SpaceDetail({ space }: { space: Space }) {
  const visit = `/contact/?type=visit&venue=${space.slug}`;
  return (
    <>
      <PageHero
        eyebrow={`${space.setting} · ${space.kind === "lawn" ? "Lawn" : "Banquet"}`}
        title={space.name}
        lede={space.summary}
        image={space.photos[0]?.src}
        imageAlt=""
      />
      <article className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/">Home</Link>
            <span className="px-2">/</span>
            <Link href="/services/">Venues</Link>
            <span className="px-2">/</span>
            <Link href={space.kind === "lawn" ? "/lawns/" : "/banquets/"}>{space.kind === "lawn" ? "Lawns" : "Banquets"}</Link>
            <span className="px-2">/</span>
            <span aria-current="page">{space.name}</span>
          </nav>
          <div className="mt-6">
            <PhotoSwitcher photos={space.photos} emptyLabel={space.photoNote || `Photograph needed for ${space.name}.`} />
          </div>
          {space.photoNote ? <p className="mt-4 border border-gold/50 bg-sand/40 p-4 text-sm leading-6">{space.photoNote}</p> : null}
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-gold-deep">Published capacity</p>
          <p className="mt-2 font-serif text-5xl text-forest">{space.capacityLabel}</p>
          {space.capacityNote ? <p className="mt-2 text-sm leading-6 text-muted">{space.capacityNote}</p> : null}
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between gap-4 border-b border-line py-2"><dt>Setting</dt><dd>{space.setting}</dd></div>
            {space.areaLabel ? <div className="flex justify-between gap-4 border-b border-line py-2"><dt>{space.kind === "lawn" ? "Published dimension" : "Published area"}</dt><dd>{space.areaLabel}</dd></div> : null}
            {space.height ? <div className="flex justify-between gap-4 border-b border-line py-2"><dt>Ceiling height</dt><dd>{space.height}</dd></div> : null}
          </dl>
          {space.areaPending ? <p className="mt-4 border border-gold/50 bg-sand/40 p-4 text-sm leading-6">{space.areaPending}</p> : null}
          {space.seating.length ? (
            <div className="mt-6">
              <h2 className="font-serif text-3xl">Seating layouts</h2>
              <p className="mt-2 text-sm text-muted">These are layout figures, separate from the overall capacity above.</p>
              <ul className="mt-3 space-y-3">
                {space.seating.map((seat) => (
                  <li key={seat.label} className="border-b border-line pb-3 text-sm">
                    <span className="text-forest">{seat.label}: {seat.value}</span>
                    {seat.needsConfirmation ? <span className="mt-1 block text-gold-deep">{seat.note}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <h2 className="mt-8 font-serif text-3xl">What the room offers</h2>
          <ul className="mt-3 space-y-2 text-sm leading-6">
            {space.amenities.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <Link href={visit} data-cta={`book-${space.slug}`} className="mt-8 btn btn-primary">
            Book a Venue Visit
          </Link>
        </div>
      </article>
    </>
  );
}
