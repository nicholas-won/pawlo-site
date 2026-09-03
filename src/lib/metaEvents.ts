/**
 * Thin wrapper over the Meta Pixel's fbq.
 *
 * Callers don't need to know whether the pixel is configured, loaded, or
 * blocked — every one of those cases is a silent no-op, so tracking can never
 * break a form submit or a click handler.
 *
 * Keep the event list short. Aggregated Event Measurement allows only 8 events
 * per domain, ranked by priority, and every extra one dilutes the ranking that
 * actually drives iOS optimization.
 */

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

type EventParams = Record<string, string | number>;

/** A Meta-defined event name (Lead, ViewContent, Purchase...). */
export function trackStandardEvent(name: string, params?: EventParams) {
  if (typeof window === "undefined") return;
  window.fbq?.("track", name, params);
}

/** An event name we invented. Needs a Custom Conversion to be optimizable. */
export function trackCustomEvent(name: string, params?: EventParams) {
  if (typeof window === "undefined") return;
  window.fbq?.("trackCustom", name, params);
}
