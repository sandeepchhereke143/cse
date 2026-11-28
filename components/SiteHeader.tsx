"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

const nav = [
  { href: "/", label: "Home" },
  {
    href: "/services/",
    label: "Venues",
    children: [
      { href: "/lawns/", label: "Lawns" },
      { href: "/banquets/", label: "Banquets" },
      { href: "/rooms/", label: "Rooms" },
    ],
  },
  { href: "/weddings-events/", label: "Weddings & Events" },
  { href: "/catering-services/", label: "Catering" },
  { href: "/gallery1/", label: "Gallery" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

function active(href: string, path: string) {
  if (href === "/") return path === "/";
  if (href === "/services/") {
    return ["/services/", "/lawns/", "/banquets/", "/rooms/"].some((item) => path.startsWith(item));
  }
  return path === href || path.startsWith(href);
}

export function SiteHeader() {
  const path = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [venuesPath, setVenuesPath] = useState<string | null>(null);
  const open = menuPath === path;
  const venuesOpen = venuesPath === path;
  const menuId = useId();
  const venuesId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const linkClass = "whitespace-nowrap text-[0.78rem] font-medium uppercase tracking-[0.12em] text-forest hover:text-moss";
  const here = (href: string) => path === href || path.startsWith(href);
  const menuItemClass = (href: string) =>
    `block px-4 py-2.5 text-xs font-medium uppercase tracking-[0.12em] ${here(href) ? "bg-sand/70 text-forest" : "text-forest hover:bg-sand/50"}`;

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-ivory text-forest">
      <div className="mx-auto flex h-[4.75rem] max-w-7xl items-center gap-6 px-5">
        <Link href="/" className="inline-flex shrink-0 items-center" data-cta="logo-home">
          <Image src="/photos/logo-gold.png" alt="Bhandari’s Farm & Resort" width={2172} height={724} className="h-12 w-auto sm:h-14" />
        </Link>

        <nav className="ml-auto hidden items-center gap-x-4 lg:flex" aria-label="Primary">
          {nav.map((item) =>
            item.children ? (
              <div key={item.href} className="relative flex h-[4.75rem] items-center" onMouseEnter={() => setVenuesPath(path)} onMouseLeave={() => setVenuesPath(null)}>
                <button
                  type="button"
                  className={`inline-flex items-center gap-1.5 ${linkClass} ${active(item.href, path) ? "underline decoration-gold-deep decoration-2 underline-offset-8" : ""}`}
                  aria-expanded={venuesOpen}
                  aria-controls={venuesId}
                  onClick={() => setVenuesPath(venuesOpen ? null : path)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      setVenuesPath(null);
                      event.currentTarget.focus();
                    }
                  }}
                >
                  Venues
                  <svg aria-hidden="true" viewBox="0 0 12 12" className={`h-2.5 w-2.5 fill-current transition-transform ${venuesOpen ? "rotate-180" : ""}`}>
                    <path d="M2.2 4.2 6 8l3.8-3.8" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </button>
                <div id={venuesId} className={`absolute left-1/2 top-full z-50 w-52 -translate-x-1/2 ${venuesOpen ? "block" : "hidden"}`} hidden={!venuesOpen}>
                  <ul className="border border-t-2 border-line border-t-gold bg-ivory py-2 shadow-[0_18px_40px_rgb(16_38_30/0.16)]">
                    <li>
                      <Link className={menuItemClass("/services/")} href="/services/" aria-current={here("/services/") ? "page" : undefined}>
                        All venues
                      </Link>
                    </li>
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link className={menuItemClass(child.href)} href={child.href} aria-current={here(child.href) ? "page" : undefined}>
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} className={`${linkClass} ${active(item.href, path) ? "underline decoration-gold-deep decoration-2 underline-offset-8" : ""}`} aria-current={active(item.href, path) ? "page" : undefined}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <Link href="/contact/?type=visit" data-cta="header-book-visit" className="btn btn-primary hidden whitespace-nowrap lg:inline-flex">
          Book a Venue Visit
        </Link>

        <button
          ref={buttonRef}
          type="button"
          className="ml-auto inline-flex min-h-12 min-w-12 items-center justify-center text-forest lg:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setMenuPath(path)}
        >
          <span className="sr-only">Open menu</span>
          <span aria-hidden="true" className="flex flex-col gap-1.5">
            <span className="block h-0.5 w-6 bg-current" />
            <span className="block h-0.5 w-6 bg-current" />
            <span className="block h-0.5 w-6 bg-current" />
          </span>
        </button>
      </div>

      <div id={menuId} role="dialog" aria-modal="true" aria-label="Menu" hidden={!open} className={`fixed inset-0 z-50 bg-forest-deep text-ivory lg:hidden ${open ? "block" : "hidden"}`}>
        <div className="flex items-center justify-between px-5 pt-5">
          <Image src="/photos/logo-gold-on-dark.png" alt="" width={2172} height={724} className="h-11 w-auto" />
          <button ref={closeRef} type="button" className="min-h-12 min-w-12 text-lg" onClick={() => { setMenuPath(null); buttonRef.current?.focus(); }}>
            Close
          </button>
        </div>
        <nav className="mt-6 px-5" aria-label="Mobile">
          <ul className="space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block py-3 text-2xl font-medium uppercase tracking-[0.12em]" onClick={() => setMenuPath(null)}>
                  {item.label}
                </Link>
                {item.children ? (
                  <ul className="mb-2 ml-1 space-y-1">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} className="block py-2 text-sm font-medium uppercase tracking-[0.12em] text-sand" onClick={() => setMenuPath(null)}>
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <Link href="/contact/?type=visit" data-cta="mobile-menu-book-visit" className="mt-6 btn btn-primary" onClick={() => setMenuPath(null)}>
            Book a Venue Visit
          </Link>
        </nav>
      </div>
    </header>
  );
}
