// Cookie consent: starts or stops the analytics according to the visitor's choice in the CookieYes banner.
import { startAnalytics, stopAnalytics } from "./analytics";

declare global {
  interface Window {
    getCkyConsent?: () => { categories: Record<string, boolean> };
  }
}

function applyConsent() {
  if (window.getCkyConsent?.().categories.analytics) startAnalytics();
  else stopAnalytics();
}

document.addEventListener("cookieyes_banner_load", applyConsent);
document.addEventListener("cookieyes_consent_update", applyConsent);
// The banner may have loaded before this script ran.
if (window.getCkyConsent) applyConsent();
