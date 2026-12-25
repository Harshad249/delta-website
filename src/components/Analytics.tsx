"use client";

import Script from "next/script";
import { useEffect } from "react";

// Google Analytics 4. Loads only when NEXT_PUBLIC_GA_ID is set (e.g. G-XXXXXXXXXX).
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

type Gtag = (...args: unknown[]) => void;

/** Send a GA4 event; does nothing when analytics isn't configured. */
export function trackEvent(name: string, params: Record<string, string | number | undefined> = {}) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (gtag) gtag("event", name, params);
}

export function Analytics() {
  // Count clicks on phone, WhatsApp and email links anywhere on the site
  useEffect(() => {
    if (!GA_ID) return;
    function onClick(e: MouseEvent) {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      const href = a?.getAttribute("href") ?? "";
      const where = window.location.pathname;
      if (href.startsWith("tel:")) trackEvent("click_call", { link: href.slice(4), page: where });
      else if (href.includes("wa.me/")) trackEvent("click_whatsapp", { page: where });
      else if (href.startsWith("mailto:")) trackEvent("click_email", { link: href.slice(7), page: where });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
