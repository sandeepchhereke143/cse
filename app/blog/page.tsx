import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { articles } from "@/content/blog";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Journal",
  "Notes on choosing a banquet hall or marriage garden in Indore, from Bhandari’s Farm & Resort.",
  "/blog/",
);

export default function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Journal" title="From the resort" lede="Two articles from the previous site. Sample comments and sidebar widgets are not carried over." image="/photos/hero-onyx.jpg" imageAlt="" />
      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-2">
        {articles.map((article) => (
          <article key={article.slug} className="border border-line bg-paper">
            <Link href={article.href} className="relative block aspect-[16/9]">
              <Image src={article.image} alt={article.imageAlt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </Link>
            <div className="p-5">
              <p className="text-xs uppercase tracking-[0.16em] text-gold-deep">{article.dateLabel}</p>
              <h2 className="mt-2 font-serif text-3xl"><Link href={article.href}>{article.title}</Link></h2>
              <p className="mt-3 text-sm leading-6 text-muted">{article.description}</p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
