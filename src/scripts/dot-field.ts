// Draws a dot grid over its parent; dots near the cursor (or a wandering point) grow, turn accent and part.
const GAP = 28;
const DOT = 1.4;
const DOT_ACTIVE = 4;
const REACH = 180;
const PUSH = 7;
const IDLE_MS = 3000;

document.querySelectorAll<HTMLCanvasElement>("[data-dot-field]").forEach((canvas) => {
  const context = canvas.getContext("2d");
  const host = canvas.parentElement;
  if (!context || !host) return;

  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const dark = matchMedia("(prefers-color-scheme: dark)");
  let color = "";
  let accent = "";
  let width = 0;
  let height = 0;
  let onScreen = false;
  let request = 0;
  let last = 0;
  let pointer: { x: number; y: number; time: number } | undefined;
  let focus: { x: number; y: number } | undefined;

  const readColors = () => {
    const style = getComputedStyle(canvas);
    color = style.color;
    accent = style.getPropertyValue("--color-accent").trim();
  };

  const dot = (x: number, y: number, radius: number, fill: string, alpha: number) => {
    context.globalAlpha = alpha;
    context.fillStyle = fill;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
  };

  // Only the rows between top and bottom are repainted, so a tall field stays cheap.
  const draw = (top: number, bottom: number) => {
    context.clearRect(0, top, width, bottom - top);
    for (let y = Math.floor(top / GAP) * GAP + GAP / 2; y < bottom + GAP; y += GAP) {
      for (let x = GAP / 2; x < width; x += GAP) {
        const dx = focus ? x - focus.x : REACH;
        const dy = focus ? y - focus.y : REACH;
        const distance = Math.hypot(dx, dy);
        const near = Math.max(0, 1 - distance / REACH);
        if (!near) {
          dot(x, y, DOT, color, 0.15);
          continue;
        }
        const t = near * near * (3 - 2 * near);
        const push = distance ? (PUSH * t) / distance : 0;
        const px = x + dx * push;
        const py = y + dy * push;
        const radius = DOT + (DOT_ACTIVE - DOT) * t;
        dot(px, py, radius, color, 0.15 * (1 - t));
        dot(px, py, radius, accent, 0.65 * t);
      }
    }
  };

  const frame = (now: number) => {
    const rect = canvas.getBoundingClientRect();
    const top = Math.max(0, -rect.top);
    const bottom = Math.min(height, innerHeight - rect.top);
    const x = pointer ? pointer.x - rect.left : -1;
    const y = pointer ? pointer.y - rect.top : -1;
    const following = !!pointer && now - pointer.time < IDLE_MS && x >= 0 && x <= width && y >= 0 && y <= height;
    const seconds = now / 1000;
    const target = following
      ? { x, y }
      : {
          x: width * (0.5 + 0.34 * Math.sin(seconds * 0.23)),
          y: (top + bottom) / 2 + (bottom - top) * 0.3 * Math.sin(seconds * 0.31 + 1),
        };
    // Eases towards the target at the same pace on every refresh rate; wandering is lazier.
    const ease = 1 - Math.exp(-Math.min(now - last, 100) / (following ? 120 : 700));
    focus ??= { ...target };
    focus.x += (target.x - focus.x) * ease;
    focus.y += (target.y - focus.y) * ease;
    last = now;
    draw(top, bottom);
    request = requestAnimationFrame(frame);
  };

  const update = () => {
    cancelAnimationFrame(request);
    if (still.matches) {
      focus = undefined;
      draw(0, height);
    } else if (onScreen) {
      last = performance.now();
      request = requestAnimationFrame(frame);
    }
  };

  const resize = () => {
    width = host.clientWidth;
    height = host.clientHeight;
    // Very tall canvases fail on phones above about 16 million pixels.
    const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(16e6 / (width * height || 1)));
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    update();
  };

  addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "touch") pointer = { x: event.clientX, y: event.clientY, time: performance.now() };
    },
    { passive: true },
  );
  still.addEventListener("change", update);
  dark.addEventListener("change", () => {
    readColors();
    update();
  });
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    update();
  }).observe(canvas);

  readColors();
  new ResizeObserver(resize).observe(host);
});
