import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Virtual Kitchen",
  "Virtual Kitchen by Bhandari, the Indore delivery kitchen described on the current website.",
  "/virtual-kitchen/",
);

export default function VirtualKitchenPage() {
  return (
    <>
      <PageHero eyebrow="Venture" title="Virtual Kitchen" lede="A delivery kitchen from Bhandari’s, described as bringing meals to addresses in Indore." />
      <article className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
        <div className="relative aspect-[4/3] bg-ivory">
          <Image src="/photos/venture-kitchen.jpg" alt="Virtual Kitchen by Bhandari, with the line delivering across Indore and contactless takeaway available" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain" />
        </div>
        <div className="space-y-4 leading-7 text-muted">
          <p>
            The current page presents Virtual Kitchen as a Bhandari kitchen for Indore, with online ordering and delivery. The published graphic adds “Delivering across Indore” and “Contactless takeaway available”.
          </p>
          <p>
            No ordering link, menu, service-area map or opening hours were found on the page. Those details should be added only after the business confirms them. The Instagram name printed on the graphic is virtual_kitchen_bybhandari.
          </p>
        </div>
      </article>
    </>
  );
}
