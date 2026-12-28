// PostHog analytics: loads only after the visitor has agreed, and clears its stored data otherwise.
import type { PostHog } from "posthog-js";

const consentKey = "analytics-consent";
// Public project key (EU cloud), visible in the site source by design.
const projectKey = "phc_zZ2D3px6BJaFWzbQawLZ2iTXgX5NqhnvQKYoc7aYjya8";
const isLive = import.meta.env.PROD && location.hostname !== "localhost";

let client: PostHog | undefined;

export type Consent = "granted" | "denied";

export function getConsent(): Consent | null {
  try {
    const value = localStorage.getItem(consentKey);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export async function startAnalytics() {
  if (!isLive || client) return;
  const { default: posthog } = await import("posthog-js");
  if (getConsent() !== "granted") return;
  client = posthog.init(projectKey, {
    api_host: "https://eu.i.posthog.com",
    ui_host: "https://eu.posthog.com",
    defaults: "2026-08-30",
    person_profiles: "identified_only",
    // The privacy policy promises that typed text never appears in recordings.
    session_recording: { maskAllInputs: true },
  });
}

export function clearAnalyticsData() {
  const isPostHogKey = (key: string) => /^(__)?ph_/.test(key);
  try {
    [localStorage, sessionStorage].forEach((storage) =>
      Object.keys(storage).filter(isPostHogKey).forEach((key) => storage.removeItem(key)),
    );
  } catch {
    // Storage is blocked, so there is nothing to clear.
  }
  const names = document.cookie.split("; ").map((cookie) => cookie.split("=")[0]).filter(isPostHogKey);
  const domains = ["", `; domain=${location.hostname}`, `; domain=.${location.hostname.split(".").slice(-2).join(".")}`];
  names.forEach((name) => domains.forEach((domain) => (document.cookie = `${name}=; max-age=0; path=/${domain}`)));
}

export function setConsent(consent: Consent) {
  try {
    localStorage.setItem(consentKey, consent);
  } catch {
    // Without storage the choice cannot be remembered, so nothing is measured.
  }
  if (consent === "granted") return void startAnalytics();
  if (!client) return clearAnalyticsData();
  // A reload is the only way to unload the running library; the next page start clears its data.
  client.opt_out_capturing();
  location.reload();
}
