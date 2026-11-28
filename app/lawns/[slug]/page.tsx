import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SpaceDetail } from "@/components/SpaceDetail";
import { getSpace, lawns } from "@/content/venues";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return lawns.map((lawn) => ({ slug: lawn.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const space = getSpace("lawn", slug);
  if (!space) return {};
  return pageMeta(space.seoTitle, space.seoDescription, space.href, space.photos[0]?.src);
}

export default function LawnPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p className="mx-auto max-w-6xl px-5 py-24 text-forest">Loading the lawn…</p>}>
      <LawnDetail params={params} />
    </Suspense>
  );
}

async function LawnDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const space = getSpace("lawn", slug);
  if (!space) notFound();
  return <SpaceDetail space={space} />;
}
