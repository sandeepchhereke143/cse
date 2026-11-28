import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { albums, getAlbum } from "@/content/gallery";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return albums.map((album) => ({ slug: album.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const album = getAlbum(slug);
  if (!album) return {};
  return pageMeta(album.title, album.description, `/gallery/${album.slug}/`, album.images[0]?.src);
}

export default function AlbumPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p className="mx-auto max-w-6xl px-5 py-24 text-forest">Loading the album…</p>}>
      <AlbumDetail params={params} />
    </Suspense>
  );
}

async function AlbumDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const album = getAlbum(slug);
  if (!album) notFound();
  return (
    <>
      <PageHero eyebrow="Album" title={album.title} lede={album.description} image={album.images[0]?.src} imageAlt="" />
      <article className="mx-auto max-w-6xl px-5 py-16">
        <p className="text-sm">
          <Link className="underline" href="/gallery1/">All photographs</Link>
          {album.venueHref ? (
            <>
              <span className="px-2">·</span>
              <Link className="underline" href={album.venueHref}>{album.venueLabel}</Link>
            </>
          ) : null}
        </p>
        {album.emptyNote ? <p className="mt-8 border border-dashed border-gold bg-sand/40 p-5 text-sm leading-6">{album.emptyNote}</p> : null}
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {album.images.map((image) => (
            <li key={image.src} className="relative aspect-[4/3]">
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </li>
          ))}
        </ul>
      </article>
    </>
  );
}
