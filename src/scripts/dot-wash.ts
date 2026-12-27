// Fills a canvas with the accent color as a halftone wave: grid dots grow from the bottom up until they merge.
const COLUMNS = 18;
// How much of the way the wave front is spread over; larger means a longer band of growing dots.
const SPREAD = 0.7;

export const paintDotWash = (canvas: HTMLCanvasElement, width: number, height: number, progress: number) => {
  const context = canvas.getContext("2d");
  if (!context) return;

  const ratio = Math.min(window.devicePixelRatio, 2);
  if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
  }
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);
  if (progress <= 0) return;

  context.fillStyle = getComputedStyle(canvas).getPropertyValue("--color-accent");
  if (progress >= 1) {
    context.fillRect(0, 0, width, height);
    return;
  }

  const cell = width / COLUMNS;
  // At this radius neighbouring dots of a square grid cover the gaps between them.
  const full = cell * 0.75;
  context.beginPath();
  for (let row = 0; row * cell < height + cell; row++) {
    const y = row * cell;
    const delay = 1 - Math.min(1, y / height);
    const grown = Math.min(1, Math.max(0, (progress * (1 + SPREAD) - delay) / SPREAD));
    if (!grown) continue;
    for (let column = 0; column <= COLUMNS; column++) {
      const x = column * cell;
      context.moveTo(x + full * grown, y);
      context.arc(x, y, full * grown, 0, Math.PI * 2);
    }
  }
  context.fill();
};
