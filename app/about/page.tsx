import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "About Bhandari’s",
  "The story of Virender Kumar Bhandari, Bhandari Caterers since 1980, and Bhandari’s Farm & Resort in Indore.",
  "/about/",
  "/photos/about-home.jpg",
);

const milestones = [
  { year: "1954", text: "Virender Kumar Bhandari, known locally as Bindu Bhaiya, began as a manager at Indore Coffee House and stayed for 26 years." },
  { year: "1980", text: "He started catering in Indore, at a time when organised catering was still new in the city." },
  { year: "1995", text: "The company built a team of chefs, outdoor banquet managers, service staff and hostesses." },
  { year: "2001", text: "Menus, signature dishes and occasion-wise crockery were developed for guests who wanted a custom meal." },
  { year: "2008", text: "Bhandari Farm & Resort opened on the Indore bypass, giving the catering a permanent address with lawns and banquets." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="About Bhandari’s"
        lede="He always taught the family to be the best, not necessarily the biggest."
        image="/photos/about-home.jpg"
        imageAlt=""
      />
      <article className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
        <div className="grid items-center gap-10 border-b border-line pb-14 lg:grid-cols-[18rem_1fr] lg:gap-16">
          <figure>
            <Image
              src="/photos/founder-bhandari.png"
              alt="Portrait of Virender Kumar Bhandari, founder of Bhandari Caterers"
              width={274}
              height={313}
              className="h-auto w-full"
            />
            <figcaption className="mt-4 text-sm leading-6">
              <span className="block font-medium text-ink">{site.founder}</span>
              <span className="text-muted">Founder, {site.caterer}. Known locally as {site.founderLocalName}.</span>
            </figcaption>
          </figure>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-gold-deep">Since {site.heritageYear}</p>
            <h2 className="mt-3 max-w-xl font-serif text-4xl leading-tight text-forest">
              {site.founder} founded {site.caterer} in Indore.
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-muted">
              Known locally as {site.founderLocalName}, he spent 26 years at Indore Coffee House before starting the catering business in {site.heritageYear}. Bhandari Farm &amp; Resort opened on the Indore bypass in {site.resortYear}.
            </p>
          </div>
        </div>

        <ol className="mt-4">
          {milestones.map((item) => (
            <li key={item.year} className="grid gap-2 border-b border-line py-8 sm:grid-cols-[8rem_1fr] sm:items-baseline sm:gap-12">
              <p className="font-serif text-4xl text-gold-deep">{item.year}</p>
              <p className="max-w-3xl text-base leading-7">{item.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <section className="card-lift group border border-line bg-paper p-8 hover:border-gold">
            <h2 className="font-serif text-4xl text-forest">Mission</h2>
            <span className="mt-4 block h-px w-12 bg-gold transition-all duration-300 group-hover:w-20" />
            <p className="mt-4 leading-7 text-muted">
              Keep improving the kitchen, the service and the property, with equipment that can hold a standard for outdoor catering.
            </p>
          </section>
          <section className="card-lift group border border-line bg-paper p-8 hover:border-gold">
            <h2 className="font-serif text-4xl text-forest">Vision</h2>
            <span className="mt-4 block h-px w-12 bg-gold transition-all duration-300 group-hover:w-20" />
            <p className="mt-4 leading-7 text-muted">
              Offer a setting and a meal that feel considered, with cooking treated as carefully as the room it is served in.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
