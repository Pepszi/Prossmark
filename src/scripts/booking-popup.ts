// Opens Google's appointment popup from [data-booking-button]. Google's files load
// only on the first click, so visitors who don't book send nothing to Google.
export {};

declare global {
  interface Window {
    calendar?: {
      schedulingButton: { load(options: { url: string; color: string; label: string; target: Element }): void };
    };
  }
}

const googleFile = "https://calendar.google.com/calendar/scheduling-button-script";
const link = document.querySelector<HTMLAnchorElement>("[data-booking-button]");
let googleButton: Promise<HTMLButtonElement> | undefined;

function loadFile(element: HTMLScriptElement | HTMLLinkElement) {
  return new Promise((resolve, reject) => {
    element.onload = resolve;
    element.onerror = reject;
    document.head.append(element);
  });
}

async function createGoogleButton(target: HTMLAnchorElement) {
  await Promise.all([
    loadFile(Object.assign(document.createElement("link"), { rel: "stylesheet", href: `${googleFile}.css` })),
    loadFile(Object.assign(document.createElement("script"), { src: `${googleFile}.js` })),
  ]);
  const label = target.textContent?.trim() ?? "";
  window.calendar!.schedulingButton.load({ url: target.href, color: "#0f2a2a", label, target });

  // Google adds its own button after the link: it stays hidden and only opens the popup.
  const button = target.nextElementSibling as HTMLButtonElement;
  button.style.display = "none";
  button.focus = () => target.focus();
  return button;
}

link?.addEventListener("click", async (event) => {
  event.preventDefault();
  try {
    googleButton ??= createGoogleButton(link);
    const button = await googleButton;
    if (document.querySelector(".booking-popup")) return;
    button.click();
    document.body.lastElementChild?.classList.add("booking-popup");
  } catch {
    // Google's files are blocked or unavailable: open the booking page itself.
    window.location.href = link.href;
  }
});
