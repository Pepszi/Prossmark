// Sends the contact form in the background, so a failed submission keeps what the visitor typed.
const form = document.querySelector<HTMLFormElement>("[data-contact-form]");
const error = form?.querySelector<HTMLElement>("[data-form-error]");
const button = form?.querySelector<HTMLButtonElement>("button[type=submit]");

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!error || !button || button.disabled) return;
  error.hidden = true;
  button.disabled = true;
  try {
    const response = await fetch(form.action, { method: "POST", body: new FormData(form) });
    if (!response.ok || !response.redirected) throw new Error(`Status ${response.status}`);
    window.location.href = response.url;
  } catch {
    error.hidden = false;
    button.disabled = false;
  }
});

// The browser may restore the page from its cache with the button still disabled.
window.addEventListener("pageshow", () => {
  if (button) button.disabled = false;
});

export {};
