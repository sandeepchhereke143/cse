import { Suspense } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { MapEmbed } from "@/components/MapEmbed";
import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Contact",
  "Call, write or request a venue visit at Bhandari Farm and Resort, Kanadia Road, By-pass Square, Indore 452003.",
  "/contact/",
);

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Bookings" title="Contact" lede="Tell us the occasion, a preferred date and how many guests you expect. The team will confirm the visit." image="/photos/about-home.jpg" imageAlt="" />
      <section className="mx-auto grid max-w-6xl items-start gap-8 px-5 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div className="grid gap-8">
          <div className="border border-line bg-paper p-8">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-gold-deep">Keep in touch</p>
            <h2 className="mt-3 font-serif text-4xl text-forest">{site.legalName}</h2>
            <address className="mt-4 not-italic leading-7">
              {site.address.street}<br />
              {site.address.city} {site.address.postalCode}
            </address>
            <ul className="mt-5 space-y-2">
              {site.phones.map((phone) => (
                <li key={phone.tel}>
                  <a className="underline decoration-gold underline-offset-4" href={`tel:${phone.tel}`} data-cta={`call-${phone.label.toLowerCase()}`}>
                    {phone.display}
                  </a>
                </li>
              ))}
              <li><a className="underline decoration-gold underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a></li>
            </ul>
            <p className="mt-5 text-sm leading-6">{site.hours}</p>
            <p className="mt-2 text-sm leading-6 text-muted">The booking team confirms the visit time, including weekends.</p>
          </div>
          <MapEmbed />
        </div>
        <Suspense fallback={<p>Loading the enquiry form…</p>}>
          <EnquiryForm />
        </Suspense>
      </section>
    </>
  );
}
