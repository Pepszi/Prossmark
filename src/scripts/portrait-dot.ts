// Lets the brand dot behind the portrait lean slightly towards the mouse.
const root = document.querySelector<HTMLElement>("[data-portrait-story]");
const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
// The furthest the dot moves from its resting place, in pixels.
const RANGE = 24;

if (root) {
  window.addEventListener(
    "pointermove",
    (event) => {
      if (!motion.matches || event.pointerType !== "mouse") return;
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = (event.clientY / window.innerHeight) * 2 - 1;
      root.style.setProperty("--dot-x", `${x * RANGE}px`);
      root.style.setProperty("--dot-y", `${y * RANGE}px`);
    },
    { passive: true },
  );
}
