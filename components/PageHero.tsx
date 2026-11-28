import Image from "next/image";

type Props = {
  eyebrow: string;
  title: string;
  lede: string;
  image?: string;
  imageAlt?: string;
};

export function PageHero({ eyebrow, title, lede, image, imageAlt }: Props) {
  return (
    <section className="relative flex min-h-[46vh] items-end bg-forest-deep text-ivory">
      {image ? (
        <Image src={image} alt={imageAlt || ""} fill preload fetchPriority="high" decoding="sync" sizes="100vw" className="object-cover opacity-50" />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/70 to-forest-deep/35" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-12 pt-32">
        <p className="text-xs uppercase tracking-[0.22em] text-sand">{eyebrow}</p>
        <span className="rule mt-4 bg-gold" />
        <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-[1.05] text-ivory sm:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-ivory/90">{lede}</p>
      </div>
    </section>
  );
}
