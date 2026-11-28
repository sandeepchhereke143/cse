import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Ventures",
  "Virtual Kitchen and Drive-in Cafe, the two food ventures published by Bhandari’s in Indore.",
  "/ventures/",
);

export default function VenturesPage() {
  return (
    <>
      <PageHero eyebrow="Bhandari’s" title="Ventures" lede="Two food ventures sit alongside the resort and the catering company. Ordering links, hours and delivery areas are listed only where the business has published them." />
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-16 md:grid-cols-2">
        <article className="border border-line bg-paper">
          <div className="relative aspect-[16/9] bg-ivory">
            <Image src="/photos/venture-kitchen.jpg" alt="Virtual Kitchen by Bhandari graphic: delivering across Indore, contactless takeaway available" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain" />
          </div>
          <div className="p-6">
            <h2 className="font-serif text-4xl text-forest">Virtual Kitchen</h2>
            <p className="mt-3 text-sm leading-6">Delivery and contactless takeaway, as printed on the published graphic. An ordering link was not on the current website.</p>
            <Link className="mt-4 inline-flex min-h-11 items-center underline" href="/virtual-kitchen/">Virtual Kitchen</Link>
          </div>
        </article>
        <article className="border border-line bg-paper p-6">
          <p className="text-xs uppercase tracking-[0.16em] text-gold-deep">Photograph needed</p>
          <h2 className="mt-3 font-serif text-4xl text-forest">Drive-in Cafe</h2>
          <p className="mt-3 text-sm leading-6">The current page describes a drive-in and doorstep delivery. Hours, a menu and an ordering link are not published.</p>
          <Link className="mt-4 inline-flex min-h-11 items-center underline" href="/drive-in-cafe/">Drive-in Cafe</Link>
        </article>
      </section>
    </>
  );
}
