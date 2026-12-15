"use client";

import type {
  AnalyticsEventName,
  AnalyticsEventPayload,
  AnalyticsPropertyValue,
} from "./analytics-schema";

/**
 * Dispatches a non-blocking, privacy-safe user interaction event to `/api/events`.
 * Uses `navigator.sendBeacon` when available so navigation clicks are never dropped.
 */
export function trackEvent(
  event: AnalyticsEventName,
  properties?: Record<string, AnalyticsPropertyValue>,
): void {
  if (typeof window === "undefined") return;

  const payload: AnalyticsEventPayload = {
    event,
    path: window.location.pathname || "/",
    properties,
    timestamp: new Date().toISOString(),
  };

  const body = JSON.stringify(payload);

  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon("/api/events", blob)) {
        return;
      }
    }

    if (typeof fetch === "function") {
      void fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      }).catch(() => undefined);
    }
  } catch {
    // Analytics must never interrupt user flows.
  }
}
