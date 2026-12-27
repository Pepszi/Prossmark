// Draws accent dots on a grid only around the cursor (or a wandering point without a mouse), slightly parted.
const GAP = 28;
const DOT = 1.4;
const DOT_ACTIVE = 4;
const REACH = 180;
const PUSH = 7;

document.querySelectorAll<HTMLCanvasElement>("[data-dot-field]").forEach((canvas) => {
  const context = canvas.getContext("2d");
  const host = canvas.parentElement;
  if (!context || !host) return;

  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0;
  let height = 0;
  let onScreen = false;
  let request = 0;
  let last = 0;
  let pointer: { x: number; y: number } | undefined;
  let focus: { x: number; y: number } | undefined;
  let painted: { x: number; y: number } | undefined;

  // Repaints only the circle around the focus, so a tall field stays cheap.
  const draw = () => {
    const margin = REACH + PUSH + DOT_ACTIVE;
    if (painted) context.clearRect(painted.x - margin, painted.y - margin, margin * 2, margin * 2);
    painted = focus && { ...focus };
    if (!focus) return;
    context.fillStyle = getComputedStyle(canvas).getPropertyValue("--color-accent");
    const first = (value: number) => Math.max(0, Math.floor((value - REACH) / GAP)) * GAP + GAP / 2;
    for (let y = first(focus.y); y < Math.min(height, focus.y + REACH); y += GAP) {
      for (let x = first(focus.x); x < Math.min(width, focus.x + REACH); x += GAP) {
        const dx = x - focus.x;
        const dy = y - focus.y;
        const distance = Math.hypot(dx, dy);
        const near = Math.max(0, 1 - distance / REACH);
        if (!near) continue;
        const t = near * near * (3 - 2 * near);
        const push = distance ? (PUSH * t) / distance : 0;
        context.globalAlpha = 0.65 * t;
        context.beginPath();
        context.arc(x + dx * push, y + dy * push, DOT + (DOT_ACTIVE - DOT) * t, 0, Math.PI * 2);
        context.fill();
      }
    }
  };

  const frame = (now: number) => {
    const rect = canvas.getBoundingClientRect();
    const top = Math.max(0, -rect.top);
    const bottom = Math.min(height, innerHeight - rect.top);
    const x = pointer ? pointer.x - rect.left : -1;
    const y = pointer ? pointer.y - rect.top : -1;
    const following = !!pointer && x >= 0 && x <= width && y >= 0 && y <= height;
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
    draw();
    request = requestAnimationFrame(frame);
  };

  const update = () => {
    cancelAnimationFrame(request);
    if (still.matches) {
      focus = undefined;
      draw();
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
    painted = undefined;
    update();
  };

  addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "touch") pointer = { x: event.clientX, y: event.clientY };
    },
    { passive: true },
  );
  document.documentElement.addEventListener("pointerleave", () => {
    pointer = undefined;
  });
  still.addEventListener("change", update);
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    update();
  }).observe(canvas);

  new ResizeObserver(resize).observe(host);
});
