"use client";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...params });

  if (window.gtag) {
    window.gtag("event", eventName, params);
  }

  if (window.fbq) {
    window.fbq("trackCustom", eventName, params);
  }
}

export function trackStepComplete(step: number) {
  trackEvent("form_step_complete", { step });
}

export function trackFormSubmit(state?: string) {
  trackEvent("form_submission", { state: state || "unknown" });
}

export function trackFormAbandonment(step: number) {
  trackEvent("form_abandonment", { step });
}

export function trackCallClick(location: string) {
  trackEvent("call_click", { location });
}

export function trackCTAClick(location: string) {
  trackEvent("cta_click", { location });
}

export function trackLead(phone: string) {
  trackEvent("Lead", { content_name: "medicare_lead" });
  if (window.fbq) {
    window.fbq("track", "Lead", { phone_hash: phone.slice(-4) });
  }
}
