// Scroll-driven stop motion: one frame travels between two slots and flips through the photos.
import { paintDotWash } from "./dot-wash";

const root = document.querySelector<HTMLElement>("[data-portrait-story]");

if (root) {
  const find = (name: string) => root.querySelector<HTMLElement>(`[data-portrait-${name}]`)!;
  const start = find("start");
  const end = find("end");
  const frame = find("frame");
  const still = find("static");
  const text = find("text");
  const wash = frame.querySelector("canvas")!;
  const images = [...frame.querySelectorAll("img")];
  // Must match the media query that hides the static photo and the text in PortraitStory.astro.
  const motion = window.matchMedia("(scripting: enabled) and (prefers-reduced-motion: no-preference)");

  const clamp = (value: number) => Math.min(1, Math.max(0, value));
  let shown = 0;
  let pending = 0;
  let path = { x: 0, y: 0, scale: 1, distance: 1 };

  const show = (index: number) => {
    // Keep the previous photo until the next one has arrived, so the frame never blinks.
    if (index === shown || !images[index].complete) return;
    images[shown].classList.add("opacity-0");
    images[index].classList.remove("opacity-0");
    shown = index;
  };

  // 01 holds for the first 15% of the way, 02–07 get 10% each, and 08 holds from 75%.
  const frameAt = (progress: number) => {
    if (progress < 0.15) return 0;
    if (progress >= 0.75) return images.length - 1;
    return 1 + Math.floor((progress - 0.15) / 0.1);
  };

  const render = () => {
    pending = 0;
    if (!motion.matches) return;
    const progress = clamp(window.scrollY / path.distance);
    const scale = path.scale + (1 - path.scale) * progress;
    frame.style.transform = `translate(${path.x * progress}px, ${path.y * progress}px) scale(${scale})`;
    frame.style.borderRadius = `${4 / scale}px`;
    show(frameAt(progress));
    // The backdrop turns accent while the photos change. The frame is 4:5.
    paintDotWash(wash, frame.offsetWidth, frame.offsetWidth * 1.25, clamp((progress - 0.15) / 0.65));
    const reveal = clamp((progress - 0.7) / 0.2);
    text.style.opacity = String(reveal);
    text.style.transform = `translateY(${16 * (1 - reveal)}px)`;
  };

  const schedule = () => {
    pending ||= requestAnimationFrame(render);
  };

  const measure = () => {
    if (!motion.matches) {
      frame.removeAttribute("style");
      text.removeAttribute("style");
      still.removeAttribute("style");
      show(0);
      paintDotWash(wash, 0, 0, 0);
      return;
    }
    const from = start.getBoundingClientRect();
    const to = end.getBoundingClientRect();
    frame.style.width = `${to.width}px`;
    // The trip ends when the target slot is centred on screen, about one screen of scrolling.
    const centred = to.top + window.scrollY + to.height / 2 - window.innerHeight / 2;
    path = {
      x: to.left - from.left,
      y: to.top - from.top,
      scale: from.width / to.width,
      distance: Math.max(centred, window.innerHeight / 2),
    };
    render();
  };

  images.forEach((image) => image.addEventListener("load", schedule));
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", measure);
  motion.addEventListener("change", measure);
  // Also covers late layout shifts such as the web font arriving.
  new ResizeObserver(measure).observe(document.body);
  measure();
}
