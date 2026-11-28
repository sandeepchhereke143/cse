import Link from "next/link";
import { site, whatsappHref, whatsappNumber } from "@/content/site";

export function MobileBar() {
  const whatsapp = whatsappNumber();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 backdrop-blur md:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <nav className="grid grid-cols-2" aria-label="Quick actions" style={{ gridTemplateColumns: whatsapp ? "1fr 1fr 1.3fr" : "1fr 1.4fr" }}>
        <a className="flex min-h-14 items-center justify-center text-sm text-forest" href={`tel:${site.phones[0].tel}`} data-cta="mobile-call">
          Call
        </a>
        {whatsapp ? (
          <a className="flex min-h-14 items-center justify-center text-sm text-forest" href={whatsappHref()} data-cta="mobile-whatsapp">
            WhatsApp
          </a>
        ) : null}
        <Link className="btn btn-primary min-h-14 w-full" href="/contact/?type=visit" data-cta="mobile-book-visit">
          Book Visit
        </Link>
      </nav>
    </div>
  );
}
