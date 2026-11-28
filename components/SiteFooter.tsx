import type { ReactNode } from "react";
import Link from "next/link";
import { articles } from "@/content/blog";
import { mapsDirectionsUrl, site } from "@/content/site";

const year = 2026;

function Heading({ children }: { children: string }) {
  return (
    <h2 className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory">
      <span aria-hidden="true" className="h-0.5 w-5 bg-gold" />
      {children}
    </h2>
  );
}

export function SiteFooter() {
  return (
    <footer id="footer" className="bg-forest-deep text-ivory">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10 lg:px-8">
        <div>
          <Heading>Keep in Touch</Heading>
          <ul className="mt-6 space-y-4 text-sm leading-6 text-ivory/85">
            <li className="flex gap-3">
              <PinIcon />
              <span>
                {site.address.street}, {site.address.city} {site.address.postalCode}
              </span>
            </li>
            <li className="flex gap-3">
              <PhoneIcon />
              <a className="hover:text-gold" href={`tel:${site.phones[0].tel}`}>
                {site.phones[0].display}
              </a>
            </li>
            <li className="flex gap-3">
              <MailIcon />
              <a className="hover:text-gold" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <ClockIcon />
              <span>{site.hours}</span>
            </li>
          </ul>
          <a className="mt-5 inline-flex text-sm text-gold underline underline-offset-4" href={mapsDirectionsUrl()} target="_blank" rel="noopener noreferrer">
            Get Directions
          </a>
        </div>

        <div>
          <Heading>About Bhandari’s</Heading>
          <p className="mt-6 text-xs font-semibold uppercase leading-6 tracking-[0.04em] text-ivory/90">
            Central India’s most prominent resort and catering service!
          </p>
          <p className="mt-4 text-sm leading-6 text-ivory/80">
            Unforgettable Moments, Exquisite Flavors: Your Perfect Wedding, Our Expert Touch. Discover the Best Wedding Planner and Catering Service!
          </p>
          <a
            className="mt-6 inline-flex min-h-11 items-center rounded-full border border-ivory/50 px-5 text-xs font-semibold uppercase tracking-[0.14em] hover:border-gold hover:text-gold"
            href={site.brochure}
            target="_blank"
            rel="noopener noreferrer"
          >
            Download Brochure!
          </a>
        </div>

        <div>
          <Heading>Blogs</Heading>
          <ul className="mt-6 space-y-4">
            {articles.map((article) => (
              <li key={article.slug} className="flex gap-3 text-sm leading-6">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <Link className="text-gold hover:text-ivory" href={article.href}>
                  {article.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.14em]">Bhandari Farm &amp; Resort</p>
          <div className="flex flex-col gap-4 text-xs text-ivory/70 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} Bhandari’s – The Events Specialists. All rights reserved.
              <span className="px-2">|</span>
              <Link className="underline underline-offset-4 hover:text-ivory" href="/terms-of-use/">Terms of Use</Link>
              <span className="px-2">|</span>
              <Link className="underline underline-offset-4 hover:text-ivory" href="/privacy-policy/">Privacy Policy</Link>
            </p>
            <ul className="flex gap-2">
              <li><Social href={site.youtube} label="YouTube"><YouTubeIcon /></Social></li>
              <li><Social href={site.facebook} label="Facebook"><FacebookIcon /></Social></li>
              <li><Social href={site.instagram} label="Instagram"><InstagramIcon /></Social></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Social({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ivory/40 text-ivory hover:border-gold hover:text-gold"
    >
      {children}
    </a>
  );
}

function PinIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 fill-none stroke-current" strokeWidth="1.6">
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 fill-none stroke-current" strokeWidth="1.6">
      <path d="M7 3.8h2.4l1.2 3-1.6 1a12 12 0 0 0 5.2 5.2l1-1.6 3 1.2V19a2 2 0 0 1-2.2 2A16 16 0 0 1 3 7.8 2 2 0 0 1 5 5.6" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 fill-none stroke-current" strokeWidth="1.6">
      <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 fill-none stroke-current" strokeWidth="1.6">
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4.5l3 2" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
      <path d="M23 12.2s0-3.2-.4-4.6c-.2-.9-.9-1.6-1.8-1.8C19.2 5.4 12 5.4 12 5.4s-7.2 0-8.8.4c-.9.2-1.6.9-1.8 1.8C1 9 1 12.2 1 12.2s0 3.2.4 4.6c.2.9.9 1.6 1.8 1.8 1.6.4 8.8.4 8.8.4s7.2 0 8.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.6.4-4.6zM9.8 15.5v-6.6l6.2 3.3-6.2 3.3z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
      <path d="M14.5 8.5V6.8c0-.7.5-1 1.2-1H17V3h-2.1C12.2 3 11 4.4 11 6.6v1.9H9v2.8h2V21h3.5v-9.7h2.3l.4-2.8h-2.7z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.6">
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}
