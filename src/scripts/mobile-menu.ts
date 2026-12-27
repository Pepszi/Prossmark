// Mobile menu: opens and closes it, locks page scroll while open, and closes it
// on the X, an outside click, Escape, a link click or when the desktop layout returns.
const header = document.querySelector<HTMLElement>("[data-header]");
const toggle = header?.querySelector<HTMLButtonElement>("[data-menu-toggle]");

if (header && toggle) {
  const isOpen = () => header.hasAttribute("data-open");

  const setOpen = (open: boolean) => {
    header.toggleAttribute("data-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Menü bezárása" : "Menü megnyitása");
    document.documentElement.classList.toggle("overflow-hidden", open);
    // Keeps keyboard and screen reader focus out of the covered page.
    document.querySelectorAll<HTMLElement>("main, body > footer").forEach((element) => (element.inert = open));
  };

  toggle.addEventListener("click", () => setOpen(!isOpen()));
  document.querySelector("[data-menu-overlay]")?.addEventListener("click", () => setOpen(false));
  header.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !isOpen()) return;
    setOpen(false);
    toggle.focus();
  });
  window.matchMedia("(min-width: 64rem)").addEventListener("change", (event) => event.matches && setOpen(false));
}
