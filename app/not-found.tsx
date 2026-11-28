import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-36">
      <p className="text-xs uppercase tracking-[0.18em] text-gold-deep">404</p>
      <h1 className="mt-3 font-serif text-6xl text-forest">This page is not on the site</h1>
      <p className="mt-4 leading-7 text-muted">The address may have changed. The venues and the enquiry form are the quickest way back.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link className="btn btn-primary" href="/services/">Venues</Link>
        <Link className="btn btn-ghost text-forest" href="/contact/?type=visit">Book a Venue Visit</Link>
      </div>
    </section>
  );
}
