// PostHog analytics: loads only after the visitor has agreed, and clears its stored data otherwise.
import type { PostHog } from "posthog-js";

// Public project key (EU cloud), visible in the site source by design.
const projectKey = "phc_zZ2D3px6BJaFWzbQawLZ2iTXgX5NqhnvQKYoc7aYjya8";
const isLive = import.meta.env.PROD && location.hostname !== "localhost";

let client: PostHog | undefined;
let allowed = false;

export async function startAnalytics() {
  allowed = true;
  if (!isLive || client) return;
  const { default: posthog } = await import("posthog-js");
  // Consent may have been withdrawn, or a second call may have finished, during the import.
  if (!allowed || client) return;
  client = posthog.init(projectKey, {
    // Managed reverse proxy; ui_host keeps links pointing back to PostHog.
    api_host: "https://p.prossmark.hu",
    ui_host: "https://eu.posthog.com",
    defaults: "2026-08-30",
    person_profiles: "identified_only",
    // The privacy policy promises that typed text never appears in recordings.
    session_recording: { maskAllInputs: true },
  });
}

function clearAnalyticsData() {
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

export function stopAnalytics() {
  allowed = false;
  if (!client) return clearAnalyticsData();
  client.opt_out_capturing();
  // A reload is the only way to unload the running library; the next page start clears its data.
  // The delay lets CookieYes log the choice first.
  setTimeout(() => location.reload(), 500);
}
