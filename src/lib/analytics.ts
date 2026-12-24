import { contactConfig } from "@/data/contactConfig";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackEvent(
  eventName: string,
  params: Record<string, string | number | boolean> = {}
) {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...params });
  }
}

export function trackLeadConversion(projectType: string) {
  trackEvent("generate_lead", {
    event_category: "estimate",
    event_label: projectType,
    currency: "USD",
    value: 1,
  });

  const { googleAdsId, googleAdsLeadLabel } = contactConfig.analytics;
  if (
    typeof window !== "undefined" &&
    typeof window.gtag === "function" &&
    googleAdsId &&
    googleAdsLeadLabel
  ) {
    window.gtag("event", "conversion", {
      send_to: `${googleAdsId}/${googleAdsLeadLabel}`,
    });
  }
}
