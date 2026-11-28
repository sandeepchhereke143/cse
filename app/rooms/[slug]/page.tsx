import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { PhotoSwitcher } from "@/components/PhotoSwitcher";
import { getRoom, rooms } from "@/content/rooms";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) return {};
  return pageMeta(room.seoTitle, room.seoDescription, room.href, room.photos[0]?.src);
}

export default function RoomPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p className="mx-auto max-w-6xl px-5 py-24 text-forest">Loading the suite…</p>}>
      <RoomDetail params={params} />
    </Suspense>
  );
}

async function RoomDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) notFound();
  return (
    <>
      <PageHero eyebrow="Guest room" title={room.name} lede={room.summary} image={room.photos[0]?.src} imageAlt="" />
      <article className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-2">
        <PhotoSwitcher photos={room.photos} emptyLabel={room.photoNote || `Photograph needed for the ${room.name}.`} />
        <div>
          <h2 className="font-serif text-3xl text-forest">Published amenities</h2>
          <ul className="mt-4 space-y-2 text-sm">{room.amenities.map((item) => <li key={item}>{item}</li>)}</ul>
          <p className="mt-6 text-sm leading-6">{room.bedNote}</p>
          {room.photoNote ? <p className="mt-4 border border-gold/50 bg-sand/40 p-4 text-sm leading-6">{room.photoNote}</p> : null}
          <Link href={`/contact/?type=accommodation&venue=${room.slug}`} data-cta={`room-${room.slug}`} className="mt-8 btn btn-primary">
            Ask About Guest Accommodation
          </Link>
        </div>
      </article>
    </>
  );
}
