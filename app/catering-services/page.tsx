import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Catering in Indore",
  "Bhandari Caterers, cooking for celebrations since 1980, at Bhandari’s Farm & Resort and by confirmed arrangement.",
  "/catering-services/",
);

export default function CateringPage() {
  return (
    <>
      <PageHero
        eyebrow={`Since ${site.heritageYear}`}
        title="Catering"
        lede="Bhandari Caterers began in Indore in 1980. The resort kitchen now cooks for weddings and events on the property."
        image="/photos/lawn-d.jpg"
        imageAlt=""
      />
      <article className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4 leading-7 text-muted">
            <p>
              Menus are built around the celebration: a wedding, a corporate meal, a social function or a smaller party. The booking team confirms the dishes, the guest count and the service style before the event.
            </p>
            <p>
              The catering brochure on the current website was published in 2021. Treat it as a reference, not as the menu you will be served, until the kitchen confirms what is current.
            </p>
            <p>
              Outdoor catering has been part of the company’s story since the early years, including outdoor banquet teams. A service area for off-site events is not published here. If you need catering away from the resort, say so on the form and the team will confirm whether they can cover that location.
            </p>
            <p>
              Live counters are arranged only when they are confirmed for that function. They are not listed as a standing menu.
            </p>
          </div>
          <aside>
            <h2 className="font-serif text-3xl text-forest">Plates from the kitchen</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                ["/photos/5.1.png", "Thali with dal, sabzi, chutney and baati"],
                ["/photos/5.2.png", "Curry, roti and salad"],
                ["/photos/5.3.png", "Pasta with olives"],
                ["/photos/5.4.png", "Grilled paneer"],
              ].map(([src, alt]) => (
                <div key={src} className="relative aspect-square overflow-hidden bg-sand">
                  <Image src={src} alt={alt} fill sizes="40vw" className="object-cover" />
                </div>
              ))}
            </div>
            <a className="mt-4 inline-flex min-h-11 items-center underline" href={site.brochure}>
              Open the 2021 brochure
            </a>
          </aside>
        </div>
        <h2 className="mt-16 font-serif text-4xl text-forest">What to send with a quote request</h2>
        <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-sm leading-6">
          <li>Event type, preferred date and approximate guest count</li>
          <li>Whether the meal is at the resort or at another address</li>
          <li>Any dietary notes in the message</li>
        </ul>
        <Link href="/contact/?type=catering" data-cta="catering-quote" className="mt-8 btn btn-primary">
          Request Catering Quote
        </Link>
      </article>
    </>
  );
}
