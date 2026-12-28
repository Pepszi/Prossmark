// Cookie banner: asks for analytics consent on the first visit and reopens from the footer link.
import { clearAnalyticsData, getConsent, setConsent, startAnalytics, type Consent } from "./analytics";

const banner = document.querySelector<HTMLElement>("[data-cookie-banner]");

if (banner) {
  let opener: HTMLElement | null = null;

  const consent = getConsent();
  if (consent === "granted") startAnalytics();
  else clearAnalyticsData();
  banner.hidden = consent !== null;

  document.querySelectorAll<HTMLElement>("[data-cookie-settings]").forEach((button) =>
    button.addEventListener("click", () => {
      opener = button;
      banner.hidden = false;
      banner.focus();
    }),
  );

  banner.querySelectorAll<HTMLElement>("[data-consent]").forEach((button) =>
    button.addEventListener("click", () => {
      banner.hidden = true;
      opener?.focus({ preventScroll: true });
      opener = null;
      setConsent(button.dataset.consent as Consent);
    }),
  );
}
