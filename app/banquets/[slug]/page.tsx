import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SpaceDetail } from "@/components/SpaceDetail";
import { banquets, getSpace } from "@/content/venues";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return banquets.map((hall) => ({ slug: hall.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const space = getSpace("banquet", slug);
  if (!space) return {};
  return pageMeta(space.seoTitle, space.seoDescription, space.href, space.photos[0]?.src);
}

export default function BanquetPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p className="mx-auto max-w-6xl px-5 py-24 text-forest">Loading the hall…</p>}>
      <BanquetDetail params={params} />
    </Suspense>
  );
}

async function BanquetDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const space = getSpace("banquet", slug);
  if (!space) notFound();
  return <SpaceDetail space={space} />;
}
