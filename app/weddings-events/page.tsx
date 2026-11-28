import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { occasions } from "@/content/events";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Weddings & Events",
  "Weddings, corporate events, social gatherings and birthday parties at Bhandari’s Farm & Resort, Indore.",
  "/weddings-events/",
);

export default function WeddingsEventsPage() {
  return (
    <>
      <PageHero eyebrow="Celebrations" title="Weddings and events" lede="Choose the occasion and the enquiry form opens with that event type already filled in." image="/photos/hero-stage.jpg" imageAlt="" />
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-16 md:grid-cols-2">
        {occasions.map((occasion) => (
          <article key={occasion.slug} className="border border-line bg-paper p-6">
            <h2 className="font-serif text-4xl text-forest">{occasion.title}</h2>
            <p className="mt-3 leading-7 text-muted">{occasion.lede}</p>
            <Link href={occasion.href} className="mt-4 inline-flex min-h-11 items-center underline decoration-gold underline-offset-4">
              {occasion.title}
            </Link>
          </article>
        ))}
      </section>
    </>
  );
}
