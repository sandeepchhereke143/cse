import Image from "next/image";
import Link from "next/link";
import { articles } from "@/content/blog";
import { occasions } from "@/content/events";
import { site } from "@/content/site";
import { featuredSpaces } from "@/content/venues";
import { pageMeta } from "@/lib/seo";
import { VenueCard } from "@/components/VenueCard";

export const metadata = pageMeta(
  "Wedding Venues & Catering in Indore",
  "Explore landscaped lawns, indoor banquets and guest suites at Bhandari’s Farm & Resort, Kanadia Square.",
  "/",
);

const testimonials = [
  {
    quote: "Working with Bhandari’s was an absolute dream. From the moment we started planning, they were attentive and understood the day we wanted.",
    name: "Anil Kataria",
    place: "Indore",
  },
  {
    quote: "The planners handled the logistics and the timing, which let us enjoy the wedding with our guests.",
    name: "Rajat Jain",
    place: "Indore",
  },
  {
    quote: "Our guests talked about the décor and how smoothly the event moved from one moment to the next.",
    name: "Arihant Salgia",
    place: "Bhopal",
  },
  {
    quote: "If you want a wedding that feels looked after from the first meeting to the last plate, talk to Bhandari’s.",
    name: "Romil Neema",
    place: "Ujjain",
  },
];

const albums = [
  { href: "/gallery/luxury-wedding-decor/", title: "Evening stage", image: "/photos/hero-stage.jpg", alt: "Floral canopy and chandeliers over a wedding stage" },
  { href: "/gallery/lawn-2/", title: "Lawn seating", image: "/photos/manak-3.jpg", alt: "Coloured chairs set on the lawn at night" },
  { href: "/gallery/couple-photoshoot/", title: "Couple portraits", image: "/photos/gallery-couple.jpg", alt: "Couple on a floral stage" },
  { href: "/gallery/bhandaris-entrance/", title: "The resort", image: "/photos/hero-farm.jpg", alt: "The resort building lit for an evening event" },
];

export default function HomePage() {
  return (
    <>
      <section className="relative flex min-h-[100svh] items-end bg-forest-deep text-ivory">
        <Image
          src="/photos/hero-farm.jpg"
          alt="Evening celebration at Bhandari’s Farm & Resort, with the lit building, lawn seating and event lighting"
          fill
          preload
          fetchPriority="high"
          decoding="sync"
          sizes="100vw"
          className="object-cover object-[22%_center] sm:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/25 to-transparent" />
        <div className="hero-rise relative z-10 mx-auto w-full max-w-6xl px-5 pb-28 pt-32 sm:pb-20">
          <p className="text-xs uppercase tracking-[0.22em] text-sand">Kanadia Square, Indore</p>
          <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.02] sm:text-7xl">Wedding Venues & Catering in Indore</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-ivory/95">
            Explore landscaped lawns, indoor banquets and guest suites at Bhandari’s Farm & Resort, Kanadia Square.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact/?type=visit" data-cta="home-book-visit" className="btn btn-primary">
              Book a Venue Visit
            </Link>
            <Link href="/services/" data-cta="home-explore-venues" className="btn btn-ghost">
              Explore Venues
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="text-xs uppercase tracking-[0.2em] text-gold-deep">Since 1980</p>
        <h2 className="mt-3 max-w-2xl font-serif text-5xl text-forest">Three spaces guests ask about first</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredSpaces.map((space) => (
            <div key={space.slug} className="reveal">
              <VenueCard space={space} />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-serif text-5xl text-forest">Occasions</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {occasions.map((occasion) => (
              <article key={occasion.slug} className="reveal grid gap-0 border border-line bg-ivory md:grid-cols-2">
                <div className="relative min-h-56">
                  <Image src={occasion.photos[0].src} alt={occasion.photos[0].alt} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-3xl">{occasion.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{occasion.lede}</p>
                  <Link href={occasion.href} className="mt-4 inline-flex min-h-11 items-center text-sm underline decoration-gold underline-offset-4">
                    See {occasion.title.toLowerCase()}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold-deep">Bhandari Caterers</p>
          <h2 className="mt-3 font-serif text-5xl text-forest">Catering since 1980</h2>
          <p className="mt-4 leading-7 text-muted">
            The catering business began in Indore in {site.heritageYear}. Meals for weddings and events at the resort are planned with the same kitchen, and the menu is confirmed before the function.
          </p>
          <Link href="/catering-services/" data-cta="home-catering" className="mt-6 btn btn-primary">
            View catering
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="relative aspect-square overflow-hidden">
            <Image src="/photos/5.1.png" alt="Thali with dal, sabzi, chutney and baati" fill sizes="40vw" className="object-cover" />
          </div>
          <div className="relative aspect-square overflow-hidden">
            <Image src="/photos/5.4.png" alt="Grilled paneer with salad" fill sizes="40vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-forest-deep py-20 text-ivory">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-serif text-5xl">Celebrations at the resort</h2>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {albums.map((album) => (
              <Link key={album.href} href={album.href} className="group relative block aspect-[3/4] overflow-hidden">
                <Image src={album.image} alt={album.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="zoom-img object-cover" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep to-transparent p-4 font-serif text-2xl">{album.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-serif text-5xl text-forest">What guests have written</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {testimonials.map((item) => (
            <figure key={item.name} className="card-lift group flex h-full flex-col border border-line bg-paper p-6 hover:border-gold">
              <span className="block h-px w-12 bg-gold transition-all duration-300 group-hover:w-20" />
              <blockquote className="mt-4 flex-1 font-serif text-2xl leading-snug text-forest">“{item.quote}”</blockquote>
              <figcaption className="mt-6 text-sm text-muted">{item.name}, {item.place}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-5xl text-forest">Plan your visit</h2>
            <p className="mt-4 leading-7 text-muted">
              Walk the lawns, the banquets and a guest room with the booking team. {site.address.street}, {site.address.city} {site.address.postalCode}.
            </p>
            <p className="mt-3 text-sm leading-6">{site.hours}. {site.hoursNote}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact/?type=visit" data-cta="home-plan-visit" className="btn btn-primary">
                Book a Venue Visit
              </Link>
              <a className="btn btn-ghost text-forest" href={`tel:${site.phones[0].tel}`} data-cta="home-call">
                Call {site.phones[0].display}
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-serif text-3xl text-forest">From the journal</h3>
            <ul className="mt-4 space-y-4">
              {articles.map((article) => (
                <li key={article.slug}>
                  <Link href={article.href} className="block border-b border-line py-3">
                    <span className="text-xs uppercase tracking-[0.16em] text-gold-deep">{article.dateLabel}</span>
                    <span className="mt-1 block font-serif text-2xl">{article.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
