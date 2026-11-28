import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/content/blog";

export function ArticleView({ article }: { article: Article }) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-28">
      <p className="text-xs uppercase tracking-[0.18em] text-gold-deep">{article.category} · {article.dateLabel}</p>
      <h1 className="mt-3 font-serif text-5xl leading-tight text-forest">{article.title}</h1>
      <div className="relative mt-8 aspect-[16/9]">
        <Image src={article.image} alt={article.imageAlt} fill preload fetchPriority="high" decoding="sync" sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
      </div>
      <div className="mt-8 space-y-4 leading-7">
        {article.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <p className="mt-10 text-sm">
        <Link className="underline" href="/blog/">All articles</Link>
        <span className="px-2">·</span>
        <Link className="underline" href="/contact/?type=visit">Book a venue visit</Link>
      </p>
    </article>
  );
}
