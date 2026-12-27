import { track } from "@vercel/analytics";

type EventProperties = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (command: "event", name: string, properties?: EventProperties) => void;
  }
}

/** Sends an event to Vercel Analytics and, when it is configured, Google Analytics. */
export function trackEvent(name: string, properties?: EventProperties) {
  track(name, properties);
  window.gtag?.("event", name, properties);
}
