"use client";

import { useEffect } from "react";
import Script from "next/script";
import { contactConfig } from "@/data/contactConfig";
import { trackEvent } from "@/lib/analytics";

export function Analytics() {
  const { gaMeasurementId, googleAdsId } = contactConfig.analytics;
  const primaryTagId = gaMeasurementId || googleAdsId;

  useEffect(() => {
    function handleDocumentClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLElement>("[data-cta]");
      if (!anchor) return;

      const ctaId = anchor.getAttribute("data-cta") || "unknown";
      const href = anchor.getAttribute("href") || "";

      if (href.startsWith("tel:")) {
        trackEvent("click_call", { cta_location: ctaId });
      } else if (href.startsWith("sms:")) {
        trackEvent("click_sms", { cta_location: ctaId });
      } else {
        trackEvent("click_cta", { cta_location: ctaId });
      }
    }

    document.addEventListener("click", handleDocumentClick);
    return () => document.removeEventListener("click", handleDocumentClick);
  }, []);

  if (!primaryTagId) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${primaryTagId}`}
        strategy="afterInteractive"
      />
      <Script id="spd-gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          ${gaMeasurementId ? `gtag('config', '${gaMeasurementId}');` : ""}
          ${googleAdsId ? `gtag('config', '${googleAdsId}');` : ""}
        `}
      </Script>
    </>
  );
}
