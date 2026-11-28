"use client";

import Script from "next/script";
import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: Record<string, string>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function Analytics({ measurementId }: { measurementId: string }) {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = (event.target as HTMLElement | null)?.closest("[data-cta]");
      if (!target) return;
      const cta = target.getAttribute("data-cta") || "cta";
      const page_path = window.location.pathname;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "cta_click", cta, page_path });
      window.gtag?.("event", "cta_click", { cta, page_path });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!measurementId) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
      <Script id="ga-setup" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${measurementId}',{send_page_view:true});`}
      </Script>
    </>
  );
}

export function trackEnquiry(enquiryType: string) {
  const page_path = window.location.pathname;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "enquiry_success", enquiry_type: enquiryType, page_path });
  window.gtag?.("event", "enquiry_success", { enquiry_type: enquiryType, page_path });
}
