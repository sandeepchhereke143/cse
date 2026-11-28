import { Suspense } from "react";
import { GalleryBrowser } from "@/components/GalleryBrowser";
import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Gallery",
  "Wedding, venue and room photographs from Bhandari’s Farm & Resort, Indore.",
  "/gallery1/",
);

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Photographs" title="Gallery" lede="Filter by weddings, venues, catering or rooms. Open a photograph to see it larger." image="/photos/gallery-couple.jpg" imageAlt="" />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <Suspense fallback={<p>Loading the gallery…</p>}>
          <GalleryBrowser />
        </Suspense>
      </section>
    </>
  );
}
