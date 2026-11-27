/**
 * Conversion event helper. Pushes to window.dataLayer (GTM) and gtag if present.
 * Events used on this page:
 *   click_call        – any tel: link            { location }
 *   click_sms         – any sms: link            { location }
 *   cta_quote_click   – CTA that scrolls to form { location }
 *   package_select    – package card CTA         { package }
 *   quote_form_start  – first interaction w/ form
 *   quote_form_submit – successful submit        { package, method: 'endpoint' | 'sms' }
 *   faq_open          – FAQ expanded             { question }
 */
declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
  if (typeof window.gtag === "function") {
    window.gtag("event", event, params);
  }
  if (location.hostname === "localhost") {
    // eslint-disable-next-line no-console
    console.info("[track]", event, params);
  }
}

export function scrollToQuote(location: string) {
  track("cta_quote_click", { location });
  document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "start" });
}
