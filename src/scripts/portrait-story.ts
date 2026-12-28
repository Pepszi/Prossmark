// Scroll-driven stop motion: one frame travels between two slots and flips through the photos.
const root = document.querySelector<HTMLElement>("[data-portrait-story]");

if (root) {
  const find = (name: string) => root.querySelector<HTMLElement>(`[data-portrait-${name}]`)!;
  const start = find("start");
  const end = find("end");
  const track = find("track");
  const frame = find("frame");
  const still = find("static");
  const header = document.querySelector<HTMLElement>("[data-header]");
  const text = find("text");
  const images = [...frame.querySelectorAll("img")];
  // Must match the media query that hides the static photo and the text in PortraitStory.astro.
  const motion = window.matchMedia("(scripting: enabled) and (prefers-reduced-motion: no-preference)");

  const clamp = (value: number) => Math.min(1, Math.max(0, value));
  let shown = 0;
  let pending = 0;
  // When the slots sit right below each other (phones, tablets) the browser moves the frame with
  // position: sticky, because a scripted position lags behind touch scrolling and makes it jitter.
  let sticky = false;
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
    if (!sticky) {
      const scale = path.scale + (1 - path.scale) * progress;
      frame.style.transform = `translate(${path.x * progress}px, ${path.y * progress}px) scale(${scale})`;
      frame.style.borderRadius = `${4 / scale}px`;
    }
    show(frameAt(progress));
    root.toggleAttribute("data-portrait-arrived", progress >= 0.75);
    const reveal = clamp((progress - 0.7) / 0.2);
    text.style.opacity = String(reveal);
    text.style.transform = `translateY(${16 * (1 - reveal)}px)`;
  };

  const schedule = () => {
    pending ||= requestAnimationFrame(render);
  };

  const measure = () => {
    if (!motion.matches) {
      track.removeAttribute("style");
      frame.removeAttribute("style");
      text.removeAttribute("style");
      still.removeAttribute("style");
      show(0);
      root.removeAttribute("data-portrait-arrived");
      return;
    }
    const from = start.getBoundingClientRect();
    const to = end.getBoundingClientRect();
    frame.style.width = `${to.width}px`;
    // The trip ends when the target slot is centred on screen, about one screen of scrolling.
    // On a short screen it ends with the top below the header instead, so the head is never cut off.
    const clearance = (header?.offsetHeight ?? 0) + 16;
    const highest = to.top + window.scrollY - clearance;
    const centred = to.top + window.scrollY + to.height / 2 - window.innerHeight / 2;
    path = {
      x: to.left - from.left,
      y: to.top - from.top,
      scale: from.width / to.width,
      distance: Math.max(Math.min(Math.max(centred, window.innerHeight / 2), highest), 1),
    };
    sticky = Math.abs(path.x) < 1 && Math.abs(path.scale - 1) < 0.01;
    track.style.height = sticky ? `${path.y + to.height}px` : "";
    frame.style.position = sticky ? "sticky" : "";
    frame.style.top = "";
    if (sticky) {
      frame.style.transform = "";
      frame.style.borderRadius = "";
      // svh stays the same while the mobile address bar hides, so the frame doesn't jump.
      frame.style.top = `min(max(${clearance}px, 50svh - ${to.height / 2}px), ${from.top + window.scrollY}px)`;
      path.distance = Math.max(to.top + window.scrollY - parseFloat(getComputedStyle(frame).top), 1);
    }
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
