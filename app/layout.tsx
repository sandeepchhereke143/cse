import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import { Analytics } from "@/components/Analytics";
import { JsonLd } from "@/components/JsonLd";
import { MobileBar } from "@/components/MobileBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WhatsAppChat } from "@/components/WhatsAppChat";
import { analyticsId, isIndexable, site } from "@/content/site";
import { businessJsonLd } from "@/lib/seo";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Wedding Venues & Catering in Indore | Bhandari’s Farm & Resort",
    template: "%s | Bhandari’s Farm & Resort",
  },
  description:
    "Explore landscaped lawns, indoor banquets and guest suites at Bhandari’s Farm & Resort, Kanadia Square.",
  applicationName: site.name,
  robots: isIndexable() ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <JsonLd data={businessJsonLd()} />
        <Suspense fallback={<div className="h-20" />}>
          <SiteHeader />
        </Suspense>
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileBar />
        <WhatsAppChat />
        <Analytics measurementId={analyticsId()} />
      </body>
    </html>
  );
}
